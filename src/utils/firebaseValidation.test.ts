import assert from 'node:assert/strict';
import test from 'node:test';
import {
  clampNumber,
  clampString,
  getFirebaseAuthErrorCode,
  isQuotaExceededError,
  isValidBlueprintEmail,
  isValidBlueprintId,
  MAX_FAVORITES,
  sanitizeBlueprintId,
  sanitizeFavoriteIds,
} from './firebaseValidation.ts';

test('isValidBlueprintId blocks ID poisoning characters and oversized strings', () => {
  assert.equal(isValidBlueprintId('pala-biji'), true);
  assert.equal(isValidBlueprintId('RFQ_2026-001'), true);
  assert.equal(isValidBlueprintId(''), false);
  assert.equal(isValidBlueprintId('../bad$id'), false);
  assert.equal(isValidBlueprintId('a'.repeat(129)), false);
});

test('sanitizeBlueprintId and clamp helpers enforce blueprint boundaries', () => {
  assert.equal(sanitizeBlueprintId('RFQ 2026/$1'), 'RFQ-2026--1');
  assert.equal(clampString('  hello world  ', 5), 'hello');
  assert.equal(clampNumber(999999, 1, 5000), 5000);
  assert.equal(clampNumber(Number.NaN, 10, 500), 10);
});

test('isValidBlueprintEmail validates email shape and maxLength', () => {
  assert.equal(isValidBlueprintEmail('buyer@globaltrade.com'), true);
  assert.equal(isValidBlueprintEmail('invalid-email'), false);
  assert.equal(isValidBlueprintEmail(`${'a'.repeat(160)}@x.com`), false);
});

test('sanitizeFavoriteIds deduplicates, rejects invalid IDs, and enforces MAX_FAVORITES', () => {
  const input = [
    'pala-biji',
    'pala-biji',
    '../bad',
    ...Array.from({ length: 70 }, (_, idx) => `item-${idx}`),
  ];
  const result = sanitizeFavoriteIds(input);
  assert.equal(result.length, MAX_FAVORITES);
  assert.equal(result.includes('../bad'), false);
  assert.equal(result.filter((x) => x === 'pala-biji').length, 1);
});

test('isQuotaExceededError detects Firestore quota errors safely', () => {
  assert.equal(isQuotaExceededError(new Error('Quota exceeded for free tier')), true);
  assert.equal(isQuotaExceededError(new Error('permission-denied')), false);
});

test('getFirebaseAuthErrorCode extracts code strings cleanly', () => {
  assert.equal(getFirebaseAuthErrorCode({ code: 'auth/unauthorized-domain' }), 'auth/unauthorized-domain');
  assert.equal(getFirebaseAuthErrorCode({ code: 123 }), null);
  assert.equal(getFirebaseAuthErrorCode(new Error('generic')), null);
  assert.equal(getFirebaseAuthErrorCode(null), null);
});
