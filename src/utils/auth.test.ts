import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BUYER_ROLE,
  findAccountByEmail,
  getRfqAuthRedirectMessage,
  normalizeEmail,
  shouldRequireBuyerAuthForRfq,
  validateLoginInput,
  validateSignUpInput,
  type RegisteredAccount,
} from './auth';

const SAMPLE_ACCOUNTS: RegisteredAccount[] = [
  {
    id: 'acc-1',
    companyName: 'PT Global Spice Trading',
    email: 'buyer@spice.com',
    password: 'password123',
    role: BUYER_ROLE,
    createdAt: '2026-01-01T00:00:00.000Z',
  },
];

test('shouldRequireBuyerAuthForRfq blocks guests and non-buyer roles', () => {
  assert.equal(shouldRequireBuyerAuthForRfq(null), true);
  assert.equal(
    shouldRequireBuyerAuthForRfq({
      role: 'Pemasok / Produsen Nasional',
      email: 'mitra@nusantara.co.id',
    }),
    true,
  );
  assert.equal(
    shouldRequireBuyerAuthForRfq({
      role: 'Auditor / Regulator',
      email: 'auditor@kemendag.go.id',
    }),
    true,
  );
  assert.equal(
    shouldRequireBuyerAuthForRfq({
      role: BUYER_ROLE,
      email: 'buyer@globaltrade.com',
    }),
    false,
  );
});

test('validateSignUpInput rejects invalid fields and duplicate emails', () => {
  assert.equal(
    validateSignUpInput({
      companyName: 'A',
      email: 'new@company.com',
      password: 'password123',
      existingAccounts: SAMPLE_ACCOUNTS,
    }).valid,
    false,
  );

  assert.equal(
    validateSignUpInput({
      companyName: 'PT Baru Jaya',
      email: 'invalid-email',
      password: 'password123',
      existingAccounts: SAMPLE_ACCOUNTS,
    }).valid,
    false,
  );

  assert.equal(
    validateSignUpInput({
      companyName: 'PT Baru Jaya',
      email: 'BUYER@SPICE.COM',
      password: 'password123',
      existingAccounts: SAMPLE_ACCOUNTS,
    }).valid,
    false,
  );

  assert.equal(
    validateSignUpInput({
      companyName: 'PT Baru Jaya',
      email: 'new@company.com',
      password: '123',
      existingAccounts: SAMPLE_ACCOUNTS,
    }).valid,
    false,
  );

  assert.equal(
    validateSignUpInput({
      companyName: 'PT Baru Jaya',
      email: 'new@company.com',
      password: 'password123',
      existingAccounts: SAMPLE_ACCOUNTS,
    }).valid,
    true,
  );
});

test('validateLoginInput checks registered password and allows demo accounts', () => {
  assert.equal(validateLoginInput('buyer@spice.com', 'wrongpass', SAMPLE_ACCOUNTS).valid, false);
  const okRegistered = validateLoginInput('buyer@spice.com', 'password123', SAMPLE_ACCOUNTS);
  assert.equal(okRegistered.valid, true);
  assert.equal(okRegistered.account?.companyName, 'PT Global Spice Trading');

  assert.equal(validateLoginInput('buyer@globaltrade.com', 'demo1234', SAMPLE_ACCOUNTS).valid, true);
  assert.equal(validateLoginInput('bad-email', 'demo1234', SAMPLE_ACCOUNTS).valid, false);
});

test('email lookup and RFQ redirect messages work as expected', () => {
  assert.equal(normalizeEmail('  Buyer@Spice.COM '), 'buyer@spice.com');
  assert.equal(findAccountByEmail(SAMPLE_ACCOUNTS, 'BUYER@SPICE.COM')?.id, 'acc-1');
  assert.equal(getRfqAuthRedirectMessage(null), null);
  assert.match(
    getRfqAuthRedirectMessage({ commodityName: 'Pala Biji Kering', source: 'catalog' }) ?? '',
    /Pala Biji Kering/,
  );
  assert.match(
    getRfqAuthRedirectMessage({ source: 'lock' }) ?? '',
    /mengunci alokasi/i,
  );
});
