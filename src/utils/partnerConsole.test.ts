import test from 'node:test';
import assert from 'node:assert/strict';
import { INITIAL_COMMODITIES } from '../data/commodities';
import { createSampleBuyerContracts } from './buyerConsole';
import {
  addSupplierSlot,
  buildAllocationManifestText,
  computePartnerSummary,
  filterSupplierInventory,
  flattenSupplierInventory,
  getRoleDisplayLabel,
  updateSupplierSlot,
  validatePartnerProfile,
  DEFAULT_PARTNER_PROFILE,
} from './partnerConsole';

test('computePartnerSummary aggregates warehouse stock, low stock, and order values accurately', () => {
  const contracts = createSampleBuyerContracts();
  const summary = computePartnerSummary(INITIAL_COMMODITIES, contracts);

  assert.equal(summary.totalCommodities, INITIAL_COMMODITIES.length);
  assert.equal(summary.totalWarehouseSlots, 13);
  assert.equal(summary.totalStockTon, 499);
  assert.equal(summary.lowStockCount, 1); // ID-1092 has 12 Ton
  assert.equal(summary.activeOrders, 2);
  assert.equal(summary.awaitingActionCount, 1); // 1 escrow contract
  assert.ok(summary.totalOrderValueUsd > 0);
  assert.ok(summary.avgTrustScore > 90);
});

test('flattenSupplierInventory and filterSupplierInventory match category, HS code, and region', () => {
  const rows = flattenSupplierInventory(INITIAL_COMMODITIES);
  assert.equal(rows.length, 13);

  const rempahRows = filterSupplierInventory(rows, 'Rempah', '');
  assert.equal(rempahRows.length, 5);

  const byId = filterSupplierInventory(rows, 'Semua', 'ID-0412');
  assert.equal(byId.length, 1);
  assert.equal(byId[0].commodityId, 'pala-biji');

  const byHs = filterSupplierInventory(rows, 'Semua', '1513.19');
  assert.equal(byHs.length, 2);
});

test('updateSupplierSlot validates inputs and updates commodity lowest FOB price immutably', () => {
  const invalidCap = updateSupplierSlot(INITIAL_COMMODITIES, 'pala-biji', 'ID-0412', {
    maxCap: -5,
    pricePerTon: 8300,
  });
  assert.ok(invalidCap.error);

  const invalidPrice = updateSupplierSlot(INITIAL_COMMODITIES, 'pala-biji', 'ID-0412', {
    maxCap: 40,
    pricePerTon: 0,
  });
  assert.ok(invalidPrice.error);

  const updated = updateSupplierSlot(INITIAL_COMMODITIES, 'pala-biji', 'ID-0412', {
    maxCap: 50,
    pricePerTon: 8200,
  });
  assert.equal(updated.error, null);
  const pala = updated.commodities.find((c) => c.id === 'pala-biji');
  assert.equal(pala?.suppliers[0].maxCap, 50);
  assert.equal(pala?.priceFobPerTon, 8200);
  // Original stays immutable
  assert.equal(INITIAL_COMMODITIES[0].suppliers[0].maxCap, 30);
});

test('addSupplierSlot appends a new verified warehouse batch with unique ID', () => {
  const bad = addSupplierSlot(INITIAL_COMMODITIES, 'vco', {
    region: 'Sentra Baru',
    maxCap: 0,
    pricePerTon: 3800,
  });
  assert.ok(bad.error);

  const ok = addSupplierSlot(INITIAL_COMMODITIES, 'vco', {
    region: 'Sentra Timur',
    maxCap: 25,
    pricePerTon: 3850,
  });
  assert.equal(ok.error, null);
  assert.ok(ok.createdSupplierId?.startsWith('ID-'));
  const vco = ok.commodities.find((c) => c.id === 'vco');
  assert.equal(vco?.suppliers.length, 3);
  assert.equal(vco?.priceFobPerTon, 3850);
});

test('profile validation, role labels, and manifest text work cleanly', () => {
  assert.equal(validatePartnerProfile(DEFAULT_PARTNER_PROFILE), null);
  assert.ok(
    validatePartnerProfile({ ...DEFAULT_PARTNER_PROFILE, nib: '123' }),
  );
  assert.equal(getRoleDisplayLabel('Pemasok / Produsen Nasional'), 'Pemasok Nasional');
  assert.equal(getRoleDisplayLabel('Auditor / Regulator'), 'Auditor & Regulator');

  const manifest = buildAllocationManifestText(createSampleBuyerContracts()[0]);
  assert.match(manifest, /NT-DEMO-101/);
  assert.match(manifest, /RINCIAN ALOKASI GUDANG/);
});
