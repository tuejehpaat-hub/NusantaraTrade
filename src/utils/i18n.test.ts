import test from 'node:test';
import assert from 'node:assert/strict';
import {
  detectLocaleFromLanguageTag,
  getLocalizedStage,
  resolveInitialLocale,
  translateCategory,
  translateDocStatus,
  translateKybDocStatus,
  translateRole,
  translateTimelineOption,
} from './i18n';

test('detectLocaleFromLanguageTag maps browser tags accurately', () => {
  assert.equal(detectLocaleFromLanguageTag('id-ID'), 'id');
  assert.equal(detectLocaleFromLanguageTag('in-ID'), 'id');
  assert.equal(detectLocaleFromLanguageTag('id'), 'id');
  assert.equal(detectLocaleFromLanguageTag('zh-CN'), 'zh');
  assert.equal(detectLocaleFromLanguageTag('zh-TW'), 'zh');
  assert.equal(detectLocaleFromLanguageTag('en-US'), 'en');
  assert.equal(detectLocaleFromLanguageTag('de-DE'), 'en');
  assert.equal(detectLocaleFromLanguageTag(''), 'en');
  assert.equal(detectLocaleFromLanguageTag(null), 'en');
});

test('resolveInitialLocale prefers saved locale, then browser languages, then fallback', () => {
  assert.equal(resolveInitialLocale('zh', ['id-ID']), 'zh');
  assert.equal(resolveInitialLocale('en', ['id-ID']), 'en');
  assert.equal(resolveInitialLocale('invalid', ['zh-CN', 'en-US']), 'zh');
  assert.equal(resolveInitialLocale(null, ['id-ID', 'en-US']), 'id');
  assert.equal(resolveInitialLocale(null, ['fr-FR', 'en-GB']), 'en');
  assert.equal(resolveInitialLocale(null, []), 'id');
});

test('domain translation helpers return localized labels for id, en, and zh', () => {
  assert.equal(translateCategory('Produk Kelapa', 'id'), 'Produk Kelapa');
  assert.equal(translateCategory('Produk Kelapa', 'en'), 'Coconut Products');
  assert.equal(translateCategory('Produk Kelapa', 'zh'), '椰子制品');

  assert.equal(translateRole('Pembeli Internasional (Buyer)', 'en'), 'International Buyer');
  assert.equal(translateRole('Pemasok / Produsen Nasional', 'zh'), '印尼认证供应商');

  assert.equal(translateTimelineOption('30 Hari', 'en'), 'Standard (30 Days)');
  assert.equal(translateTimelineOption('60 Hari', 'zh'), '合约 (60天)');

  assert.equal(getLocalizedStage('escrow', 'en').label, 'Escrow Protected');
  assert.equal(getLocalizedStage('shipping', 'zh').shortLabel, '运输中');

  assert.equal(translateDocStatus('Tersedia', 'en'), 'Available');
  assert.equal(translateKybDocStatus('verified', 'zh'), '已认证');
});
