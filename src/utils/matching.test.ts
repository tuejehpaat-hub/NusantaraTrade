import test from 'node:test';
import assert from 'node:assert/strict';
import { INITIAL_COMMODITIES } from '../data/commodities';
import {
  applyAllocationToCommodities,
  computeContractCode,
  filterCommodities,
  formatUsd,
  getCommodityAvailableStock,
  matchRfq,
  sortCommodities,
} from './matching';

test('getCommodityAvailableStock sums supplier capacities accurately', () => {
  const pala = INITIAL_COMMODITIES.find((c) => c.id === 'pala-biji');
  assert.ok(pala);
  assert.equal(getCommodityAvailableStock(pala), 64);
});

test('filterCommodities filters by category, HS code, cert, and supplier mode', () => {
  const coconut = filterCommodities(INITIAL_COMMODITIES, 'Produk Kelapa', '');
  assert.equal(coconut.length, 3);

  const brc = filterCommodities(INITIAL_COMMODITIES, 'Semua', 'brc');
  assert.equal(brc.length, 1);
  assert.equal(brc[0].id, 'desiccated-coconut');

  const hsMatch = filterCommodities(INITIAL_COMMODITIES, 'Semua', '0908.11', 'products');
  assert.equal(hsMatch.length, 1);
  assert.equal(hsMatch[0].id, 'pala-biji');

  const supplierRegion = filterCommodities(INITIAL_COMMODITIES, 'Semua', 'Sentra Timur', 'suppliers');
  assert.equal(supplierRegion.length, 3);

  const none = filterCommodities(INITIAL_COMMODITIES, 'Rempah', 'vco');
  assert.equal(none.length, 0);
});

test('sortCommodities sorts by price, stock, and trust score immutably', () => {
  const byPriceAsc = sortCommodities(INITIAL_COMMODITIES, 'price-asc');
  assert.equal(byPriceAsc[0].id, 'arang-briket');
  assert.equal(byPriceAsc[byPriceAsc.length - 1].id, 'pala-biji');

  const byPriceDesc = sortCommodities(INITIAL_COMMODITIES, 'price-desc');
  assert.equal(byPriceDesc[0].id, 'pala-biji');

  const byStockDesc = sortCommodities(INITIAL_COMMODITIES, 'stock-desc');
  assert.equal(byStockDesc[0].id, 'arang-briket');

  const byScoreDesc = sortCommodities(INITIAL_COMMODITIES, 'score-desc');
  assert.equal(byScoreDesc[0].id, 'vco');

  // Original order preserved
  assert.equal(INITIAL_COMMODITIES[0].id, 'pala-biji');
});

test('matchRfq activates split-order and calculates weighted average FOB and total USD', () => {
  const pala = INITIAL_COMMODITIES.find((c) => c.id === 'pala-biji')!;
  const { result, error } = matchRfq(pala, 45, 'score', '30 Hari', 'Rotterdam');

  assert.equal(error, null);
  assert.ok(result);
  assert.equal(result.isSplitOrder, true);
  assert.equal(result.allocatedVolume, 45);
  assert.equal(result.remainingVolume, 0);
  assert.equal(result.allocations.length, 2);
  assert.equal(result.allocations[0].id, 'ID-0412');
  assert.equal(result.allocations[0].allocated, 30);
  assert.equal(result.allocations[1].id, 'ID-0819');
  assert.equal(result.allocations[1].allocated, 15);
  // 30 * 8400 + 15 * 8450 = 252000 + 126750 = 378750
  assert.equal(result.totalUsd, 378750);
  assert.equal(result.weightedAvgFobPerTon, 8417);
  assert.equal(result.moqWarning, null);
});

test('matchRfq validates MOQ and reports shortfall when volume exceeds total stock', () => {
  const pala = INITIAL_COMMODITIES.find((c) => c.id === 'pala-biji')!;

  const belowMoq = matchRfq(pala, 2, 'score', '14 Hari', '');
  assert.equal(belowMoq.error, null);
  assert.ok(belowMoq.result?.moqWarning);
  assert.equal(belowMoq.result?.port, 'Pelabuhan Internasional');

  const shortfall = matchRfq(pala, 80, 'score', '30 Hari', 'Shanghai');
  assert.equal(shortfall.result?.allocatedVolume, 64);
  assert.equal(shortfall.result?.remainingVolume, 16);

  const invalid = matchRfq(pala, 0, 'score', '30 Hari', 'Shanghai');
  assert.equal(invalid.result, null);
  assert.ok(invalid.error);
});

test('matchRfq respects price priority sorting', () => {
  const vco = {
    ...INITIAL_COMMODITIES.find((c) => c.id === 'vco')!,
    suppliers: [
      { id: 'S-EXPENSIVE-HIGH', code: 'Pemasok A', region: 'Barat', maxCap: 20, score: 99, pricePerTon: 4100 },
      { id: 'S-CHEAP-MID', code: 'Pemasok B', region: 'Utara', maxCap: 20, score: 92, pricePerTon: 3800 },
    ],
  };

  const byPrice = matchRfq(vco, 15, 'price', '30 Hari', 'Tokyo');
  assert.equal(byPrice.result?.allocations[0].id, 'S-CHEAP-MID');
  assert.equal(byPrice.result?.totalUsd, 15 * 3800);

  const byScore = matchRfq(vco, 15, 'score', '30 Hari', 'Tokyo');
  assert.equal(byScore.result?.allocations[0].id, 'S-EXPENSIVE-HIGH');
});

test('applyAllocationToCommodities deducts locked stock immutably', () => {
  const pala = INITIAL_COMMODITIES.find((c) => c.id === 'pala-biji')!;
  const { result } = matchRfq(pala, 45, 'score', '30 Hari', 'Rotterdam');
  const updated = applyAllocationToCommodities(INITIAL_COMMODITIES, 'pala-biji', result!.allocations);

  const updatedPala = updated.find((c) => c.id === 'pala-biji')!;
  assert.equal(getCommodityAvailableStock(updatedPala), 19);
  assert.equal(getCommodityAvailableStock(pala), 64);
});

test('computeContractCode and formatUsd format output cleanly', () => {
  assert.equal(computeContractCode(0), 'NT-2026-001');
  assert.equal(computeContractCode(11), 'NT-2026-012');
  assert.equal(formatUsd(378750), '$378,750');
});
