import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildContractSummaryText,
  computeBuyerSummary,
  createSampleBuyerContracts,
  deriveContractDocuments,
  filterBuyerContracts,
  getContractProgressPercent,
  getContractStage,
  getNextContractStage,
} from './buyerConsole';

test('stage helpers default safely to draft and advance cleanly to completed', () => {
  const [sample] = createSampleBuyerContracts();
  const legacyContract = { ...sample, stage: undefined };

  assert.equal(getContractStage(legacyContract), 'draft');
  assert.equal(getNextContractStage('draft'), 'escrow');
  assert.equal(getNextContractStage('escrow'), 'inspection');
  assert.equal(getNextContractStage('inspection'), 'shipping');
  assert.equal(getNextContractStage('shipping'), 'completed');
  assert.equal(getNextContractStage('completed'), null);
  assert.equal(getContractProgressPercent('draft'), 20);
  assert.equal(getContractProgressPercent('completed'), 100);
});

test('computeBuyerSummary aggregates active, escrow-protected, and volume metrics accurately', () => {
  const samples = createSampleBuyerContracts();
  const completed = { ...samples[0], id: 'done-1', contractCode: 'NT-DONE-001', stage: 'completed' as const, totalUsd: 50000, allocatedVolume: 10 };
  const draft = { ...samples[1], id: 'draft-1', contractCode: 'NT-DRAFT-001', stage: 'draft' as const, totalUsd: 25000, allocatedVolume: 5 };

  const summary = computeBuyerSummary([...samples, completed, draft]);
  assert.equal(summary.totalContracts, 4);
  assert.equal(summary.completedContracts, 1);
  assert.equal(summary.activeContracts, 3);
  assert.equal(summary.awaitingEscrowCount, 1);
  assert.equal(summary.totalVolumeTon, 20 + 30 + 10 + 5);
  assert.equal(summary.totalCommitmentUsd, 78000 + 217750 + 50000 + 25000);
  // Only escrow, inspection, shipping count as protected in active escrow
  assert.equal(summary.escrowProtectedUsd, 78000 + 217750);
  assert.equal(summary.stageCounts.shipping, 1);
  assert.equal(summary.stageCounts.escrow, 1);
});

test('filterBuyerContracts filters by stage and searches code, commodity, port, and supplier', () => {
  const samples = createSampleBuyerContracts();
  assert.equal(filterBuyerContracts(samples, 'escrow', '').length, 1);
  assert.equal(filterBuyerContracts(samples, 'all', 'hamburg').length, 1);
  assert.equal(filterBuyerContracts(samples, 'all', 'ID-0564').length, 1);
  assert.equal(filterBuyerContracts(samples, 'completed', '').length, 0);
});

test('deriveContractDocuments unlocks export documents progressively by stage', () => {
  const [shipping] = createSampleBuyerContracts();
  const draftDocs = deriveContractDocuments({ ...shipping, stage: 'draft' });
  assert.equal(draftDocs.find((d) => d.docType.includes('Proforma'))?.status, 'Tersedia');
  assert.equal(draftDocs.find((d) => d.docType.includes('Escrow'))?.status, 'Dalam Proses');
  assert.equal(draftDocs.find((d) => d.docType.includes('Bill of Lading'))?.status, 'Menunggu Tahap');

  const shippingDocs = deriveContractDocuments(shipping);
  assert.equal(shippingDocs.find((d) => d.docType.includes('Escrow'))?.status, 'Tersedia');
  assert.equal(shippingDocs.find((d) => d.docType.includes('PEB'))?.status, 'Tersedia');
  assert.equal(shippingDocs.find((d) => d.docType.includes('Bill of Lading'))?.status, 'Tersedia');
});

test('buildContractSummaryText produces readable downloadable summary', () => {
  const [sample] = createSampleBuyerContracts();
  const text = buildContractSummaryText(sample);
  assert.match(text, /NT-DEMO-101/);
  assert.match(text, /\$78,000/);
  assert.match(text, /Hamburg/);
});
