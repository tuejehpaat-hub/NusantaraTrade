import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
  where,
  writeBatch,
  type Unsubscribe,
} from 'firebase/firestore';
import type { User } from 'firebase/auth';
import {
  INITIAL_COMMODITIES,
  type Commodity,
  type LockedAllocation,
  type PartnerRole,
} from '../data/commodities';
import type { KybDocStatus, KybDocumentRecord, PartnerProfile } from '../utils/partnerConsole';
import { DEFAULT_KYB_DOCUMENTS, DEFAULT_PARTNER_PROFILE } from '../utils/partnerConsole';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import {
  clampNumber,
  clampString,
  MAX_ALLOCATIONS,
  MAX_ACCOUNT_LENGTH,
  MAX_BANK_LENGTH,
  MAX_CERTS,
  MAX_COMPANY_NAME_LENGTH,
  MAX_DISPLAY_NAME_LENGTH,
  MAX_NIB_LENGTH,
  MAX_PORT_LENGTH,
  MAX_PRICE_USD,
  MAX_REGION_LENGTH,
  MAX_SHORT_LABEL_LENGTH,
  MAX_SUPPLIERS,
  MAX_TOTAL_USD,
  MAX_VOLUME_TON,
  sanitizeBlueprintId,
  sanitizeFavoriteIds,
} from '../utils/firebaseValidation';

export interface CloudUserProfile {
  uid: string;
  email: string;
  displayName: string;
  companyName: string;
  role: PartnerRole;
  favoriteIds: string[];
}

function toIsoString(value: unknown): string {
  if (value instanceof Timestamp) {
    return value.toDate().toISOString();
  }
  if (typeof value === 'string' && value.length > 0) {
    return value;
  }
  return new Date().toISOString();
}

function sanitizeCommodityForWrite(commodity: Commodity) {
  const cleanSuppliers = commodity.suppliers.slice(0, MAX_SUPPLIERS).map((sup) => ({
    id: sanitizeBlueprintId(sup.id, 'SUP-01'),
    code: clampString(sup.code, 100),
    region: clampString(sup.region, MAX_REGION_LENGTH),
    maxCap: Math.round(clampNumber(sup.maxCap, 0, 5000)),
    score: Math.round(clampNumber(sup.score, 0, 100)),
    pricePerTon: Math.round(clampNumber(sup.pricePerTon, 1, MAX_PRICE_USD)),
  }));

  const lowestPrice =
    cleanSuppliers.length > 0
      ? Math.min(...cleanSuppliers.map((s) => s.pricePerTon))
      : Math.round(clampNumber(commodity.priceFobPerTon, 1, MAX_PRICE_USD));

  return {
    id: sanitizeBlueprintId(commodity.id, 'commodity'),
    name: clampString(commodity.name, 120),
    category: commodity.category,
    imageUrl: clampString(commodity.imageUrl, 300),
    imageAlt: clampString(commodity.imageAlt, 200),
    hsCode: clampString(commodity.hsCode, 20),
    grade: clampString(commodity.grade, 100),
    packaging: clampString(commodity.packaging, 120),
    loadingPort: clampString(commodity.loadingPort, 140),
    leadTimeDays: clampString(commodity.leadTimeDays, 60),
    coaValidUntil: clampString(commodity.coaValidUntil, 60),
    moisture: clampString(commodity.moisture, 40),
    certs: commodity.certs.slice(0, MAX_CERTS).map((c) => clampString(c, 60)),
    priceFobPerTon: lowestPrice,
    moq: Math.round(clampNumber(commodity.moq, 1, 5000)),
    trustScore: Math.round(clampNumber(commodity.trustScore, 0, 100)),
    tier: clampString(commodity.tier, 30),
    suppliers: cleanSuppliers,
  };
}

function mergeWithLocalCommodityMetadata(docs: Commodity[]): Commodity[] {
  if (docs.length === 0) return INITIAL_COMMODITIES;
  const byId = new Map(docs.map((d) => [d.id, d]));
  const mergedBase = INITIAL_COMMODITIES.map((base) => {
    const cloud = byId.get(base.id);
    if (!cloud) return base;
    return {
      ...base,
      ...cloud,
      // Always keep verified bundled studio image URLs safe and intact
      imageUrl: base.imageUrl,
      imageAlt: base.imageAlt,
    };
  });
  const extras = docs.filter((d) => !INITIAL_COMMODITIES.some((b) => b.id === d.id));
  return [...mergedBase, ...extras];
}

export async function fetchCommoditiesOnce(): Promise<Commodity[]> {
  const path = 'commodities';
  try {
    const q = query(collection(db, path), limit(50));
    const snap = await getDocs(q);
    if (snap.empty) return INITIAL_COMMODITIES;
    const rows: Commodity[] = [];
    snap.forEach((docSnap) => {
      const data = docSnap.data() as Commodity;
      if (data && typeof data.id === 'string' && Array.isArray(data.suppliers)) {
        rows.push(data);
      }
    });
    return mergeWithLocalCommodityMetadata(rows);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function ensureCommoditiesSeeded(commodities: Commodity[]): Promise<void> {
  const path = 'commodities';
  try {
    const existingSnap = await getDocs(query(collection(db, path), limit(1)));
    if (!existingSnap.empty) return;
    const batch = writeBatch(db);
    for (const item of commodities.slice(0, 10)) {
      const payload = sanitizeCommodityForWrite(item);
      batch.set(doc(db, path, payload.id), {
        ...payload,
        updatedAt: serverTimestamp(),
      });
    }
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function getOrCreateUserProfile(
  user: User,
  preferredRole: PartnerRole,
  preferredCompanyName?: string,
): Promise<CloudUserProfile> {
  const path = `users/${user.uid}`;
  try {
    const ref = doc(db, 'users', user.uid);
    const snap = await getDoc(ref);
    if (snap.exists()) {
      const data = snap.data();
      return {
        uid: String(data.uid ?? user.uid),
        email: String(data.email ?? user.email ?? ''),
        displayName: String(data.displayName ?? user.displayName ?? 'User'),
        companyName: String(data.companyName ?? data.displayName ?? 'Perusahaan'),
        role: data.role as PartnerRole,
        favoriteIds: Array.isArray(data.favoriteIds) ? sanitizeFavoriteIds(data.favoriteIds) : [],
      };
    }

    const email = user.email ?? '';
    const displayName = clampString(user.displayName || email.split('@')[0] || 'User', MAX_DISPLAY_NAME_LENGTH);
    const companyName = clampString(
      preferredCompanyName ||
        (preferredRole === 'Pembeli Internasional (Buyer)'
          ? displayName
          : DEFAULT_PARTNER_PROFILE.companyName),
      MAX_COMPANY_NAME_LENGTH,
    );

    const safeCompany = companyName.length >= 2 ? companyName : 'Nusantara Partner';
    await setDoc(ref, {
      uid: user.uid,
      email,
      displayName: displayName.length >= 1 ? displayName : 'User',
      companyName: safeCompany,
      role: preferredRole,
      favoriteIds: [],
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });

    return {
      uid: user.uid,
      email,
      displayName,
      companyName: safeCompany,
      role: preferredRole,
      favoriteIds: [],
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function fetchUserProfile(uid: string): Promise<CloudUserProfile | null> {
  const path = `users/${uid}`;
  try {
    const snap = await getDoc(doc(db, 'users', uid));
    if (!snap.exists()) return null;
    const data = snap.data();
    return {
      uid: String(data.uid ?? uid),
      email: String(data.email ?? ''),
      displayName: String(data.displayName ?? 'User'),
      companyName: String(data.companyName ?? 'Perusahaan'),
      role: data.role as PartnerRole,
      favoriteIds: Array.isArray(data.favoriteIds) ? sanitizeFavoriteIds(data.favoriteIds) : [],
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function updateUserFavorites(uid: string, favoriteIds: string[]): Promise<void> {
  const path = `users/${uid}`;
  try {
    await updateDoc(doc(db, 'users', uid), {
      favoriteIds: sanitizeFavoriteIds(favoriteIds),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

function mapContractDoc(id: string, data: Record<string, unknown>): LockedAllocation {
  return {
    id,
    contractCode: String(data.contractCode ?? id),
    commodityId: String(data.commodityId ?? ''),
    commodityName: String(data.commodityName ?? ''),
    requestedVolume: Number(data.requestedVolume ?? 0),
    allocatedVolume: Number(data.allocatedVolume ?? 0),
    remainingVolume: Number(data.remainingVolume ?? 0),
    weightedAvgFobPerTon: Number(data.weightedAvgFobPerTon ?? 0),
    totalUsd: Number(data.totalUsd ?? 0),
    timeline: String(data.timeline ?? '30 Hari'),
    port: String(data.port ?? 'FOB Indonesia'),
    isSplitOrder: Boolean(data.isSplitOrder),
    allocations: Array.isArray(data.allocations)
      ? (data.allocations as LockedAllocation['allocations'])
      : [],
    stage: (data.stage as LockedAllocation['stage']) ?? 'draft',
    isSample: Boolean(data.isSample),
    createdAt: toIsoString(data.createdAt),
    updatedAt: toIsoString(data.updatedAt),
  };
}

export function subscribeBuyerContracts(
  uid: string,
  onData: (contracts: LockedAllocation[]) => void,
  onError: (err: unknown) => void,
): Unsubscribe {
  const path = 'contracts';
  const q = query(collection(db, path), where('ownerUid', '==', uid), limit(50));
  return onSnapshot(
    q,
    (snap) => {
      const items: LockedAllocation[] = [];
      snap.forEach((docSnap) => {
        items.push(mapContractDoc(docSnap.id, docSnap.data() as Record<string, unknown>));
      });
      items.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
      onData(items);
    },
    (error) => {
      onError(error);
      handleFirestoreError(error, OperationType.LIST, path);
    },
  );
}

export function subscribePartnerContracts(
  onData: (contracts: LockedAllocation[]) => void,
  onError: (err: unknown) => void,
): Unsubscribe {
  const path = 'contracts';
  const q = query(collection(db, path), limit(50));
  return onSnapshot(
    q,
    (snap) => {
      const items: LockedAllocation[] = [];
      snap.forEach((docSnap) => {
        items.push(mapContractDoc(docSnap.id, docSnap.data() as Record<string, unknown>));
      });
      items.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
      onData(items);
    },
    (error) => {
      onError(error);
      handleFirestoreError(error, OperationType.LIST, path);
    },
  );
}

function buildContractWritePayload(uid: string, buyerEmail: string, contract: LockedAllocation) {
  const cleanId = sanitizeBlueprintId(contract.id, 'contract');
  return {
    id: cleanId,
    contractCode: sanitizeBlueprintId(contract.contractCode, 'RFQ-001').slice(0, 40),
    ownerUid: uid,
    buyerEmail: buyerEmail.trim().slice(0, 160),
    commodityId: sanitizeBlueprintId(contract.commodityId, 'pala-biji'),
    commodityName: clampString(contract.commodityName, 120),
    requestedVolume: clampNumber(contract.requestedVolume, 1, MAX_VOLUME_TON),
    allocatedVolume: clampNumber(contract.allocatedVolume, 1, MAX_VOLUME_TON),
    remainingVolume: clampNumber(contract.remainingVolume, 0, MAX_VOLUME_TON),
    weightedAvgFobPerTon: clampNumber(contract.weightedAvgFobPerTon, 1, MAX_PRICE_USD),
    totalUsd: clampNumber(contract.totalUsd, 1, MAX_TOTAL_USD),
    timeline: clampString(contract.timeline || '30 Hari', 40),
    port: clampString(contract.port || 'FOB Indonesia', MAX_PORT_LENGTH),
    isSplitOrder: Boolean(contract.isSplitOrder),
    allocations: contract.allocations.slice(0, MAX_ALLOCATIONS).map((line) => ({
      id: sanitizeBlueprintId(line.id, 'SUP-01'),
      code: clampString(line.code, 100),
      region: clampString(line.region, MAX_REGION_LENGTH),
      maxCap: Math.round(clampNumber(line.maxCap, 0, 5000)),
      score: Math.round(clampNumber(line.score, 0, 100)),
      pricePerTon: Math.round(clampNumber(line.pricePerTon, 1, MAX_PRICE_USD)),
      allocated: Math.round(clampNumber(line.allocated, 1, MAX_VOLUME_TON)),
      subtotalUsd: Math.round(clampNumber(line.subtotalUsd, 1, MAX_TOTAL_USD)),
    })),
    stage: 'draft' as const,
    isSample: Boolean(contract.isSample),
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };
}

export async function lockAllocationBatch(
  uid: string,
  buyerEmail: string,
  contract: LockedAllocation,
  updatedCommodity: Commodity,
): Promise<void> {
  const path = `contracts/${contract.id}`;
  try {
    const cleanContractId = sanitizeBlueprintId(contract.id, 'contract');
    const cleanCommodity = sanitizeCommodityForWrite(updatedCommodity);
    const batch = writeBatch(db);
    batch.set(
      doc(db, 'contracts', cleanContractId),
      buildContractWritePayload(uid, buyerEmail, { ...contract, id: cleanContractId }),
    );
    batch.update(doc(db, 'commodities', cleanCommodity.id), {
      suppliers: cleanCommodity.suppliers,
      updatedAt: serverTimestamp(),
    });
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function createSampleContractsInDb(
  uid: string,
  buyerEmail: string,
  samples: LockedAllocation[],
): Promise<void> {
  const path = 'contracts';
  try {
    const batch = writeBatch(db);
    for (const sample of samples.slice(0, 5)) {
      const cleanId = sanitizeBlueprintId(`${sample.contractCode}-${uid.slice(0, 6)}`, 'sample');
      batch.set(
        doc(db, path, cleanId),
        buildContractWritePayload(uid, buyerEmail, { ...sample, id: cleanId, isSample: true }),
      );
    }
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function advanceContractStageInDb(
  contractId: string,
  nextStage: LockedAllocation['stage'],
): Promise<void> {
  const path = `contracts/${contractId}`;
  try {
    await updateDoc(doc(db, 'contracts', sanitizeBlueprintId(contractId)), {
      stage: nextStage,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteDraftContractInDb(contractId: string): Promise<void> {
  const path = `contracts/${contractId}`;
  try {
    await deleteDoc(doc(db, 'contracts', sanitizeBlueprintId(contractId)));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function updateCommoditySuppliersInDb(commodity: Commodity): Promise<void> {
  const path = `commodities/${commodity.id}`;
  try {
    const clean = sanitizeCommodityForWrite(commodity);
    await updateDoc(doc(db, 'commodities', clean.id), {
      suppliers: clean.suppliers,
      priceFobPerTon: clean.priceFobPerTon,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function getOrInitPartnerProfile(
  uid: string,
  fallbackCompanyName?: string,
): Promise<PartnerProfile> {
  const path = `partnerProfiles/${uid}`;
  try {
    const ref = doc(db, 'partnerProfiles', uid);
    const snap = await getDoc(ref);
    if (snap.exists()) {
      const data = snap.data();
      return {
        companyName: String(data.companyName ?? DEFAULT_PARTNER_PROFILE.companyName),
        nib: String(data.nib ?? DEFAULT_PARTNER_PROFILE.nib),
        mainPort: String(data.mainPort ?? DEFAULT_PARTNER_PROFILE.mainPort),
        region: String(data.region ?? DEFAULT_PARTNER_PROFILE.region),
        bankName: String(data.bankName ?? DEFAULT_PARTNER_PROFILE.bankName),
        escrowAccountNumber: String(
          data.escrowAccountNumber ?? DEFAULT_PARTNER_PROFILE.escrowAccountNumber,
        ),
        accountHolder: String(data.accountHolder ?? DEFAULT_PARTNER_PROFILE.accountHolder),
      };
    }

    const initial: PartnerProfile = {
      ...DEFAULT_PARTNER_PROFILE,
      companyName: clampString(
        fallbackCompanyName || DEFAULT_PARTNER_PROFILE.companyName,
        MAX_COMPANY_NAME_LENGTH,
      ),
      accountHolder: clampString(
        fallbackCompanyName || DEFAULT_PARTNER_PROFILE.accountHolder,
        MAX_COMPANY_NAME_LENGTH,
      ),
    };
    await setDoc(ref, {
      ownerUid: uid,
      ...initial,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return initial;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function savePartnerProfileInDb(
  uid: string,
  profile: PartnerProfile,
): Promise<void> {
  const path = `partnerProfiles/${uid}`;
  try {
    await updateDoc(doc(db, 'partnerProfiles', uid), {
      companyName: clampString(profile.companyName, MAX_COMPANY_NAME_LENGTH),
      nib: clampString(profile.nib, MAX_NIB_LENGTH),
      mainPort: clampString(profile.mainPort, MAX_PORT_LENGTH),
      region: clampString(profile.region, MAX_REGION_LENGTH),
      bankName: clampString(profile.bankName, MAX_BANK_LENGTH),
      escrowAccountNumber: clampString(profile.escrowAccountNumber, MAX_ACCOUNT_LENGTH),
      accountHolder: clampString(profile.accountHolder, MAX_COMPANY_NAME_LENGTH),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function getOrInitKybDocs(uid: string): Promise<KybDocumentRecord[]> {
  const path = `partnerProfiles/${uid}/kybDocs`;
  try {
    const colRef = collection(db, 'partnerProfiles', uid, 'kybDocs');
    const snap = await getDocs(query(colRef, limit(25)));
    if (!snap.empty) {
      const docs: KybDocumentRecord[] = [];
      snap.forEach((docSnap) => {
        const d = docSnap.data();
        docs.push({
          id: docSnap.id,
          name: String(d.name ?? ''),
          category: d.category as KybDocumentRecord['category'],
          status: d.status as KybDocStatus,
          expiryLabel: String(d.expiryLabel ?? ''),
          updatedAt: toIsoString(d.updatedAt).slice(0, 10),
        });
      });
      return docs;
    }

    const batch = writeBatch(db);
    for (const item of DEFAULT_KYB_DOCUMENTS) {
      const cleanId = sanitizeBlueprintId(item.id, 'kyb-doc');
      batch.set(doc(db, 'partnerProfiles', uid, 'kybDocs', cleanId), {
        id: cleanId,
        ownerUid: uid,
        name: clampString(item.name, 140),
        category: item.category,
        status: item.status,
        expiryLabel: clampString(item.expiryLabel, MAX_SHORT_LABEL_LENGTH),
        updatedAt: serverTimestamp(),
      });
    }
    await batch.commit();
    return DEFAULT_KYB_DOCUMENTS;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function updateKybDocStatusInDb(
  ownerUid: string,
  docId: string,
  status: KybDocStatus,
  expiryLabel: string,
): Promise<void> {
  const path = `partnerProfiles/${ownerUid}/kybDocs/${docId}`;
  try {
    await updateDoc(doc(db, 'partnerProfiles', ownerUid, 'kybDocs', sanitizeBlueprintId(docId)), {
      status,
      expiryLabel: clampString(expiryLabel, MAX_SHORT_LABEL_LENGTH),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}
