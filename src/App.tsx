/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useMemo, useRef, useState } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut, type User } from 'firebase/auth';
import {
  INITIAL_COMMODITIES,
  type Commodity,
  type CommodityCategory,
  type LockedAllocation,
  type PartnerRole,
} from './data/commodities';
import {
  applyAllocationToCommodities,
  computeContractCode,
  filterCommodities,
  getCommodityAvailableStock,
  matchRfq,
  sortCommodities,
  type MatchingPriority,
  type RfqMatchResult,
  type SearchMode,
  type SortOption,
} from './utils/matching';
import {
  createSampleBuyerContracts,
  getContractStage,
  getNextContractStage,
} from './utils/buyerConsole';
import {
  BUYER_ROLE,
  shouldRequireBuyerAuthForRfq,
  type PendingRfqIntent,
  type RegisteredAccount,
  type SessionInfo,
} from './utils/auth';
import { getLocalizedStage } from './utils/i18n';
import { useI18n } from './context/I18nContext';
import {
  addSupplierSlot,
  DEFAULT_KYB_DOCUMENTS,
  DEFAULT_PARTNER_PROFILE,
  updateSupplierSlot,
  type KybDocumentRecord,
  type PartnerProfile,
  type PartnerTab,
} from './utils/partnerConsole';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { CatalogSection } from './components/CatalogSection';
import { KybSection } from './components/KybSection';
import { RfqSection } from './components/RfqSection';
import { Footer } from './components/Footer';
import { LoginModal, type AuthTab, type LoginMode } from './components/LoginModal';
import { ProductDetailModal } from './components/ProductDetailModal';
import { Toast } from './components/Toast';
import { BuyerConsole } from './components/buyer/BuyerConsole';
import type { BuyerTab } from './components/buyer/BuyerOverviewView';
import { PartnerConsole } from './components/partner/PartnerConsole';
import { auth, googleProvider } from './lib/firebase';
import { getFirebaseAuthErrorCode, isQuotaExceededError } from './utils/firebaseValidation';
import {
  advanceContractStageInDb,
  createSampleContractsInDb,
  ensureCommoditiesSeeded,
  fetchCommoditiesOnce,
  fetchUserProfile,
  getOrCreateUserProfile,
  getOrInitKybDocs,
  getOrInitPartnerProfile,
  lockAllocationBatch,
  savePartnerProfileInDb,
  subscribeBuyerContracts,
  subscribePartnerContracts,
  updateCommoditySuppliersInDb,
  updateKybDocStatusInDb,
  updateUserFavorites,
} from './services/firestoreService';

const STORAGE_KEY_COMMODITIES = 'nusantaratrade_commodities_v2';
const STORAGE_KEY_CONTRACTS = 'nusantaratrade_contracts_v1';
const STORAGE_KEY_SESSION = 'nusantaratrade_session_v1';
const STORAGE_KEY_FAVORITES = 'nusantaratrade_favorites_v1';
const STORAGE_KEY_ACCOUNTS = 'nusantaratrade_accounts_v1';
const STORAGE_KEY_KYB_DOCS = 'nusantaratrade_kyb_docs_v1';
const STORAGE_KEY_PARTNER_PROFILE = 'nusantaratrade_partner_profile_v1';

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function loadCommoditiesWithMetadata(): Commodity[] {
  const saved = loadFromStorage<Commodity[] | null>(STORAGE_KEY_COMMODITIES, null);
  if (!saved || !Array.isArray(saved)) return INITIAL_COMMODITIES;

  return INITIAL_COMMODITIES.map((base) => {
    const match = saved.find((s) => s.id === base.id);
    if (!match || !Array.isArray(match.suppliers)) return base;

    const baseIds = new Set(base.suppliers.map((s) => s.id));
    const mergedBaseSuppliers = base.suppliers.map((sup) => {
      const savedSup = match.suppliers.find((s) => s.id === sup.id);
      if (!savedSup) return sup;
      return {
        ...sup,
        maxCap: typeof savedSup.maxCap === 'number' ? Math.max(0, savedSup.maxCap) : sup.maxCap,
        pricePerTon:
          typeof savedSup.pricePerTon === 'number' && savedSup.pricePerTon > 0
            ? savedSup.pricePerTon
            : sup.pricePerTon,
      };
    });

    const addedSuppliers = match.suppliers.filter(
      (s) => s && typeof s.id === 'string' && !baseIds.has(s.id) && typeof s.maxCap === 'number',
    );
    const allSuppliers = [...mergedBaseSuppliers, ...addedSuppliers];
    const lowestPrice =
      allSuppliers.length > 0
        ? Math.min(...allSuppliers.map((s) => s.pricePerTon))
        : base.priceFobPerTon;

    return {
      ...base,
      suppliers: allSuppliers,
      priceFobPerTon: lowestPrice,
    };
  });
}

export default function App() {
  const { locale, t } = useI18n();
  const [commodities, setCommodities] = useState<Commodity[]>(loadCommoditiesWithMetadata);
  const [lockedAllocations, setLockedAllocations] = useState<LockedAllocation[]>(() =>
    loadFromStorage<LockedAllocation[]>(STORAGE_KEY_CONTRACTS, []),
  );
  const [registeredAccounts, setRegisteredAccounts] = useState<RegisteredAccount[]>(() =>
    loadFromStorage<RegisteredAccount[]>(STORAGE_KEY_ACCOUNTS, []),
  );
  const [activeSession, setActiveSession] = useState<SessionInfo | null>(() =>
    loadFromStorage(STORAGE_KEY_SESSION, null),
  );
  const [favoriteIds, setFavoriteIds] = useState<string[]>(() =>
    loadFromStorage<string[]>(STORAGE_KEY_FAVORITES, []),
  );
  const [kybDocs, setKybDocs] = useState<KybDocumentRecord[]>(() =>
    loadFromStorage<KybDocumentRecord[]>(STORAGE_KEY_KYB_DOCS, DEFAULT_KYB_DOCUMENTS),
  );
  const [partnerProfile, setPartnerProfile] = useState<PartnerProfile>(() =>
    loadFromStorage<PartnerProfile>(STORAGE_KEY_PARTNER_PROFILE, DEFAULT_PARTNER_PROFILE),
  );
  const [viewingPublicStorefront, setViewingPublicStorefront] = useState(false);
  const [buyerTab, setBuyerTab] = useState<BuyerTab>('overview');
  const [partnerTab, setPartnerTab] = useState<PartnerTab>('overview');
  const [authReady, setAuthReady] = useState(false);
  const [firebaseUser, setFirebaseUser] = useState<User | null>(null);
  const googleSignInPendingRef = useRef(false);

  // Catalog search, mode, category & sort
  const [activeCategory, setActiveCategory] = useState<CommodityCategory>('Semua');
  const [searchQuery, setSearchQuery] = useState('');
  const [searchMode, setSearchMode] = useState<SearchMode>('products');
  const [sortBy, setSortBy] = useState<SortOption>('recommended');

  // Detail modal
  const [detailCommodityId, setDetailCommodityId] = useState<string | null>(null);

  // RFQ state
  const [selectedCommodityId, setSelectedCommodityId] = useState<string>(
    INITIAL_COMMODITIES[0].id,
  );
  const [volumeInput, setVolumeInput] = useState('45');
  const [timeline, setTimeline] = useState('30 Hari');
  const [port, setPort] = useState('');
  const [priority, setPriority] = useState<MatchingPriority>('score');
  const [formError, setFormError] = useState<string | null>(null);
  const [matchResult, setMatchResult] = useState<RfqMatchResult | null>(null);

  // UI overlays
  const [loginModalMode, setLoginModalMode] = useState<LoginMode | null>(null);
  const [loginModalTab, setLoginModalTab] = useState<AuthTab>('login');
  const [pendingRfqIntent, setPendingRfqIntent] = useState<PendingRfqIntent | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY_COMMODITIES, JSON.stringify(commodities));
    } catch {
      // Ignore storage quota errors
    }
  }, [commodities]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY_CONTRACTS, JSON.stringify(lockedAllocations));
    } catch {
      // Ignore storage quota errors
    }
  }, [lockedAllocations]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY_FAVORITES, JSON.stringify(favoriteIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [favoriteIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY_ACCOUNTS, JSON.stringify(registeredAccounts));
    } catch {
      // Ignore storage quota errors
    }
  }, [registeredAccounts]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY_KYB_DOCS, JSON.stringify(kybDocs));
    } catch {
      // Ignore storage quota errors
    }
  }, [kybDocs]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY_PARTNER_PROFILE, JSON.stringify(partnerProfile));
    } catch {
      // Ignore storage quota errors
    }
  }, [partnerProfile]);

  useEffect(() => {
    try {
      if (activeSession) {
        window.localStorage.setItem(STORAGE_KEY_SESSION, JSON.stringify(activeSession));
      } else {
        window.localStorage.removeItem(STORAGE_KEY_SESSION);
      }
    } catch {
      // Ignore storage quota errors
    }
  }, [activeSession]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  // Load public catalog snapshot once from Firestore on boot
  useEffect(() => {
    let active = true;
    fetchCommoditiesOnce()
      .then((cloudItems) => {
        if (active && cloudItems.length > 0) {
          setCommodities(cloudItems);
        }
      })
      .catch(() => {
        // Fallback to local/initial catalog silently if offline or unseeded
      });
    return () => {
      active = false;
    };
  }, []);

  // Subscribe to Firebase Auth readiness gate
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setFirebaseUser(user);
      if (user && !googleSignInPendingRef.current) {
        try {
          const profile = await fetchUserProfile(user.uid);
          if (profile) {
            setActiveSession({
              role: profile.role,
              email: profile.email,
              companyName: profile.companyName,
            });
            setFavoriteIds(profile.favoriteIds);
            if (profile.role !== BUYER_ROLE) {
              const [pProfile, pKyb] = await Promise.all([
                getOrInitPartnerProfile(user.uid, profile.companyName),
                getOrInitKybDocs(user.uid),
              ]);
              setPartnerProfile(pProfile);
              setKybDocs(pKyb);
              void ensureCommoditiesSeeded(INITIAL_COMMODITIES).catch(() => {});
            }
          }
        } catch (err) {
          if (isQuotaExceededError(err)) {
            showToast(t.toasts.requestFailed);
          }
        }
      }
      setAuthReady(true);
    });
    return unsubscribe;
  }, [t.toasts.requestFailed]);

  // Live contracts sync scoped strictly to authenticated Firebase user & role
  const firebaseUid = firebaseUser?.uid ?? null;
  const activeRole = activeSession?.role ?? null;
  useEffect(() => {
    if (!authReady || !firebaseUid || !activeRole) return;
    const onError = (err: unknown) => {
      if (isQuotaExceededError(err)) {
        showToast(t.toasts.requestFailed);
      }
    };
    const unsubscribe =
      activeRole === BUYER_ROLE
        ? subscribeBuyerContracts(firebaseUid, setLockedAllocations, onError)
        : subscribePartnerContracts(setLockedAllocations, onError);
    return unsubscribe;
  }, [authReady, firebaseUid, activeRole, t.toasts.requestFailed]);

  function showToast(msg: string) {
    setToastMessage(msg);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
      toastTimerRef.current = null;
    }, 3500);
  }

  function scrollToSection(id: string) {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  }

  const displayedCommodities = useMemo(() => {
    const filtered = filterCommodities(commodities, activeCategory, searchQuery, searchMode);
    return sortCommodities(filtered, sortBy);
  }, [commodities, activeCategory, searchQuery, searchMode, sortBy]);

  const totalAvailableStock = useMemo(
    () => commodities.reduce((sum, item) => sum + getCommodityAvailableStock(item), 0),
    [commodities],
  );

  const detailCommodity = useMemo(
    () => commodities.find((item) => item.id === detailCommodityId) ?? null,
    [commodities, detailCommodityId],
  );

  const isBuyerAuthenticated = !shouldRequireBuyerAuthForRfq(activeSession);
  const isBuyerConsoleActive = isBuyerAuthenticated && !viewingPublicStorefront;
  const isPartnerConsoleActive =
    Boolean(activeSession && activeSession.role !== BUYER_ROLE) && !viewingPublicStorefront;

  function handleQuickSearch(term: string) {
    setSearchMode('products');
    setActiveCategory('Semua');
    setSearchQuery(term);
    scrollToSection('katalog');
  }

  function handleSelectCategoryFromSidebar(category: CommodityCategory) {
    setActiveCategory(category);
    scrollToSection('katalog');
  }

  function requireBuyerAuthForRfq(intent: PendingRfqIntent): boolean {
    if (!shouldRequireBuyerAuthForRfq(activeSession)) return false;
    setPendingRfqIntent(intent);
    setLoginModalTab('login');
    setLoginModalMode('buyer');
    return true;
  }

  function handleStartRfqFromHero() {
    if (requireBuyerAuthForRfq({ source: 'hero' })) {
      return;
    }
    setBuyerTab('rfq');
    setViewingPublicStorefront(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleQuickRfq(commodityId: string, source: 'catalog' | 'detail' = 'catalog') {
    const targetCommodity = commodities.find((c) => c.id === commodityId);
    setDetailCommodityId(null);
    setSelectedCommodityId(commodityId);
    setFormError(null);
    setMatchResult(null);

    if (
      requireBuyerAuthForRfq({
        commodityId,
        commodityName: targetCommodity?.name,
        source,
      })
    ) {
      return;
    }

    setBuyerTab('rfq');
    setViewingPublicStorefront(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    showToast(t.toasts.commoditySelectedRfq);
  }

  function handleSubmitMatch() {
    const commodity = commodities.find((c) => c.id === selectedCommodityId);
    if (!commodity) {
      setFormError(t.toasts.invalidCommodity);
      return;
    }

    const parsedVolume = Number(volumeInput);
    const { result, error } = matchRfq(commodity, parsedVolume, priority, timeline, port);
    if (error || !result) {
      setFormError(error ?? t.toasts.requestFailed);
      setMatchResult(null);
      return;
    }

    setFormError(null);
    setMatchResult(result);
    showToast(t.toasts.matchingDone);
  }

  function handlePublicRfqSubmit() {
    const commodity = commodities.find((c) => c.id === selectedCommodityId);
    if (
      requireBuyerAuthForRfq({
        commodityId: commodity?.id,
        commodityName: commodity?.name,
        autoMatch: true,
        source: 'rfq-form',
      })
    ) {
      return;
    }
    handleSubmitMatch();
  }

  function handlePublicLockAllocation() {
    if (
      requireBuyerAuthForRfq({
        commodityId: selectedCommodityId,
        commodityName: matchResult?.commodityName,
        source: 'lock',
      })
    ) {
      return;
    }
    handleLockAllocation();
  }

  function handleLockAllocation(): string | null {
    if (!matchResult || matchResult.allocatedVolume === 0) return null;

    const updatedCommodities = applyAllocationToCommodities(
      commodities,
      matchResult.commodityId,
      matchResult.allocations,
    );
    const realContractsCount = lockedAllocations.filter((c) => !c.isSample).length;
    const contractCode = computeContractCode(realContractsCount);
    const nowIso = new Date().toISOString();
    const newId = `${contractCode}-${Date.now()}`;

    const newContract: LockedAllocation = {
      id: newId,
      contractCode,
      commodityId: matchResult.commodityId,
      commodityName: matchResult.commodityName,
      requestedVolume: matchResult.requestedVolume,
      allocatedVolume: matchResult.allocatedVolume,
      remainingVolume: matchResult.remainingVolume,
      weightedAvgFobPerTon: matchResult.weightedAvgFobPerTon,
      totalUsd: matchResult.totalUsd,
      timeline: matchResult.timeline,
      port: matchResult.port,
      isSplitOrder: matchResult.isSplitOrder,
      allocations: matchResult.allocations,
      createdAt: nowIso,
      updatedAt: nowIso,
      stage: 'draft',
    };

    setCommodities(updatedCommodities);
    setLockedAllocations((prev) => [newContract, ...prev]);
    setMatchResult(null);

    if (firebaseUser) {
      const updatedTargetCommodity = updatedCommodities.find(
        (c) => c.id === matchResult.commodityId,
      );
      if (updatedTargetCommodity) {
        void lockAllocationBatch(
          firebaseUser.uid,
          firebaseUser.email || activeSession?.email || '',
          newContract,
          updatedTargetCommodity,
        ).catch(() => {
          showToast(t.toasts.requestFailed);
        });
      }
    }

    showToast(t.toasts.draftCreated(contractCode));
    return newId;
  }

  function handleAdvanceContractStage(contractId: string) {
    const target = lockedAllocations.find((c) => c.id === contractId);
    if (!target) return;
    const current = getContractStage(target);
    const next = getNextContractStage(current);
    if (!next) return;
    const nextDef = getLocalizedStage(next, locale);

    setLockedAllocations((prev) =>
      prev.map((contract) =>
        contract.id === contractId
          ? {
              ...contract,
              stage: next,
              updatedAt: new Date().toISOString(),
            }
          : contract,
      ),
    );
    if (firebaseUser) {
      void advanceContractStageInDb(contractId, next).catch(() => {
        showToast(t.toasts.requestFailed);
      });
    }
    showToast(t.toasts.contractStageUpdated(target.contractCode, nextDef.label));
  }

  function handleLoadSampleContracts(context: 'buyer' | 'partner' = 'buyer') {
    const existingCodes = new Set(lockedAllocations.map((c) => c.contractCode));
    const samples = createSampleBuyerContracts().filter((s) => !existingCodes.has(s.contractCode));
    if (samples.length === 0) return;

    if (firebaseUser) {
      void createSampleContractsInDb(
        firebaseUser.uid,
        firebaseUser.email || activeSession?.email || '',
        samples,
      ).catch(() => {
        showToast(t.toasts.requestFailed);
      });
    } else {
      setLockedAllocations((prev) => [...samples, ...prev]);
    }
    showToast(
      context === 'partner' ? t.toasts.sampleLoadedPartner : t.toasts.sampleLoadedBuyer,
    );
  }

  function handleToggleFavorite(commodityId: string) {
    const exists = favoriteIds.includes(commodityId);
    const nextFavorites = exists
      ? favoriteIds.filter((id) => id !== commodityId)
      : [...favoriteIds, commodityId];
    setFavoriteIds(nextFavorites);
    if (firebaseUser) {
      void updateUserFavorites(firebaseUser.uid, nextFavorites).catch(() => {
        showToast(t.toasts.requestFailed);
      });
    }
    showToast(exists ? t.toasts.favoriteRemoved : t.toasts.favoriteAdded);
  }

  function handleUpdateSupplierSlot(
    commodityId: string,
    supplierId: string,
    updates: { maxCap: number; pricePerTon: number },
  ): string | null {
    const result = updateSupplierSlot(commodities, commodityId, supplierId, updates);
    if (result.error) return result.error;
    setCommodities(result.commodities);
    if (firebaseUser) {
      const updated = result.commodities.find((c) => c.id === commodityId);
      if (updated) {
        void updateCommoditySuppliersInDb(updated).catch(() => {
          showToast(t.toasts.requestFailed);
        });
      }
    }
    showToast(t.toasts.slotUpdated(supplierId));
    return null;
  }

  function handleAddSupplierSlot(
    commodityId: string,
    slot: { region: string; maxCap: number; pricePerTon: number },
  ): string | null {
    const result = addSupplierSlot(commodities, commodityId, slot);
    if (result.error) return result.error;
    setCommodities(result.commodities);
    if (firebaseUser) {
      const updated = result.commodities.find((c) => c.id === commodityId);
      if (updated) {
        void updateCommoditySuppliersInDb(updated).catch(() => {
          showToast(t.toasts.requestFailed);
        });
      }
    }
    showToast(t.toasts.slotAdded(result.createdSupplierId ?? 'NEW'));
    return null;
  }

  function handleUploadKybDoc(docId: string) {
    const today = new Date().toISOString().slice(0, 10);
    setKybDocs((prev) =>
      prev.map((doc) =>
        doc.id === docId
          ? {
              ...doc,
              status: 'pending',
              updatedAt: today,
              expiryLabel: 'Menunggu Verifikasi Auditor',
            }
          : doc,
      ),
    );
    if (firebaseUser) {
      void updateKybDocStatusInDb(
        firebaseUser.uid,
        docId,
        'pending',
        'Menunggu Verifikasi Auditor',
      ).catch(() => {
        showToast(t.toasts.requestFailed);
      });
    }
    showToast(t.toasts.kybUploaded);
  }

  function handleVerifyKybDoc(docId: string) {
    const today = new Date().toISOString().slice(0, 10);
    setKybDocs((prev) =>
      prev.map((doc) =>
        doc.id === docId
          ? {
              ...doc,
              status: 'verified',
              updatedAt: today,
              expiryLabel: 'Disetujui Auditor 2026',
            }
          : doc,
      ),
    );
    if (firebaseUser) {
      void updateKybDocStatusInDb(
        firebaseUser.uid,
        docId,
        'verified',
        'Disetujui Auditor 2026',
      ).catch(() => {
        showToast(t.toasts.requestFailed);
      });
    }
    showToast(t.toasts.kybVerified);
  }

  function handleSavePartnerProfile(next: PartnerProfile) {
    setPartnerProfile(next);
    if (firebaseUser) {
      void savePartnerProfileInDb(firebaseUser.uid, next).catch(() => {
        showToast(t.toasts.requestFailed);
      });
    }
    showToast(t.toasts.profileSaved);
  }

  function handleResetSimulations() {
    setCommodities(INITIAL_COMMODITIES);
    setLockedAllocations([]);
    setMatchResult(null);
    setFormError(null);
    showToast(t.toasts.simulationsReset);
  }

  function completeBuyerRedirect(intent: PendingRfqIntent | null, welcomeMessage: string) {
    setViewingPublicStorefront(false);
    if (intent) {
      const targetId = intent.commodityId ?? selectedCommodityId;
      if (intent.commodityId) {
        setSelectedCommodityId(intent.commodityId);
      }
      if (intent.autoMatch) {
        const targetCommodity = commodities.find((c) => c.id === targetId);
        if (targetCommodity) {
          const { result, error } = matchRfq(
            targetCommodity,
            Number(volumeInput),
            priority,
            timeline,
            port,
          );
          if (result && !error) {
            setFormError(null);
            setMatchResult(result);
          } else {
            setFormError(error ?? t.toasts.requestFailed);
            setMatchResult(null);
          }
        }
      }
      setBuyerTab('rfq');
      setPendingRfqIntent(null);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      showToast(
        intent.autoMatch ? t.toasts.loggedInRfqReady : t.toasts.loggedInRfqContinue,
      );
      return;
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
    showToast(welcomeMessage);
  }

  function handleLogin(payload: { role: PartnerRole; email: string; companyName?: string }) {
    const intent = pendingRfqIntent;
    setActiveSession({
      role: payload.role,
      email: payload.email,
      companyName: payload.companyName,
    });
    setLoginModalMode(null);
    if (payload.role === BUYER_ROLE) {
      completeBuyerRedirect(intent, t.toasts.welcomeBuyer);
    } else {
      setPendingRfqIntent(null);
      setViewingPublicStorefront(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      showToast(t.toasts.welcomePartner);
    }
  }

  function handleSignUp(payload: {
    role: PartnerRole;
    email: string;
    companyName: string;
    password: string;
  }) {
    const intent = pendingRfqIntent;
    const newAccount: RegisteredAccount = {
      id: `acc-${Date.now()}`,
      companyName: payload.companyName,
      email: payload.email,
      password: payload.password,
      role: payload.role,
      createdAt: new Date().toISOString(),
    };
    setRegisteredAccounts((prev) => [newAccount, ...prev]);
    setActiveSession({
      role: payload.role,
      email: payload.email,
      companyName: payload.companyName,
    });
    setLoginModalMode(null);
    if (payload.role === BUYER_ROLE) {
      completeBuyerRedirect(intent, t.toasts.buyerCreated(payload.companyName));
    } else {
      setPendingRfqIntent(null);
      setPartnerProfile((prev) => ({ ...prev, companyName: payload.companyName }));
      setViewingPublicStorefront(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      showToast(t.toasts.partnerCreated(payload.companyName));
    }
  }

  async function handleGoogleSignIn(requestedRole: PartnerRole): Promise<string | null> {
    const intent = pendingRfqIntent;
    googleSignInPendingRef.current = true;
    try {
      const credential = await signInWithPopup(auth, googleProvider);
      const user = credential.user;
      const profile = await getOrCreateUserProfile(user, requestedRole);
      setFirebaseUser(user);
      setFavoriteIds(profile.favoriteIds);
      setActiveSession({
        role: profile.role,
        email: profile.email,
        companyName: profile.companyName,
      });
      setLoginModalMode(null);

      if (profile.role === BUYER_ROLE) {
        completeBuyerRedirect(intent, t.toasts.welcomeBuyer);
      } else {
        setPendingRfqIntent(null);
        const [pProfile, pKyb] = await Promise.all([
          getOrInitPartnerProfile(user.uid, profile.companyName),
          getOrInitKybDocs(user.uid),
        ]);
        setPartnerProfile(pProfile);
        setKybDocs(pKyb);
        void ensureCommoditiesSeeded(commodities).catch(() => {});
        setViewingPublicStorefront(false);
        window.scrollTo({ top: 0, behavior: 'smooth' });
        showToast(t.toasts.welcomePartner);
      }
      return null;
    } catch (error) {
      const code = getFirebaseAuthErrorCode(error);
      console.error('Google Sign-In error:', code ?? error);
      if (isQuotaExceededError(error)) {
        return t.toasts.requestFailed;
      }
      if (code === 'auth/unauthorized-domain') {
        return t.login.googleUnauthorizedDomain(window.location.hostname || 'domain-ini');
      }
      if (code === 'auth/popup-blocked') {
        return t.login.googlePopupBlocked;
      }
      if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') {
        return t.login.googlePopupClosed;
      }
      if (code === 'auth/operation-not-allowed') {
        return t.login.googleProviderDisabled;
      }
      return code ? `${t.login.googleFailed} (${code})` : t.login.googleFailed;
    } finally {
      googleSignInPendingRef.current = false;
    }
  }

  function handleLogout() {
    if (firebaseUser) {
      void signOut(auth).catch(() => {});
    }
    setFirebaseUser(null);
    setActiveSession(null);
    setViewingPublicStorefront(false);
    showToast(t.toasts.loggedOut);
  }

  function handlePriorityChange(next: MatchingPriority) {
    setPriority(next);
    if (matchResult) {
      const commodity = commodities.find((c) => c.id === selectedCommodityId);
      if (commodity) {
        const { result } = matchRfq(
          commodity,
          Number(volumeInput),
          next,
          timeline,
          port,
        );
        if (result) setMatchResult(result);
      }
    }
  }

  return (
    <div className="min-h-screen bg-indo-surface text-slate-900">
      {isBuyerConsoleActive && activeSession ? (
        <BuyerConsole
          buyerEmail={activeSession.email}
          activeTab={buyerTab}
          onTabChange={setBuyerTab}
          commodities={commodities}
          contracts={lockedAllocations}
          favoriteIds={favoriteIds}
          selectedCommodityId={selectedCommodityId}
          volumeInput={volumeInput}
          timeline={timeline}
          port={port}
          priority={priority}
          formError={formError}
          matchResult={matchResult}
          onCommodityChange={(id) => {
            setSelectedCommodityId(id);
            setMatchResult(null);
            setFormError(null);
          }}
          onVolumeChange={setVolumeInput}
          onTimelineChange={setTimeline}
          onPortChange={setPort}
          onPriorityChange={handlePriorityChange}
          onSubmitMatch={handleSubmitMatch}
          onLockAllocation={handleLockAllocation}
          onResetSimulations={handleResetSimulations}
          onAdvanceContractStage={handleAdvanceContractStage}
          onLoadSampleContracts={() => handleLoadSampleContracts('buyer')}
          onToggleFavorite={handleToggleFavorite}
          onViewCommodityDetail={(item) => setDetailCommodityId(item.id)}
          onOpenPublicStorefront={() => {
            setViewingPublicStorefront(true);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onLogout={handleLogout}
        />
      ) : isPartnerConsoleActive && activeSession ? (
        <PartnerConsole
          partnerEmail={activeSession.email}
          partnerRole={activeSession.role}
          companyName={activeSession.companyName}
          activeTab={partnerTab}
          onTabChange={setPartnerTab}
          commodities={commodities}
          contracts={lockedAllocations}
          kybDocs={kybDocs}
          profile={partnerProfile}
          onUpdateSlot={handleUpdateSupplierSlot}
          onAddSlot={handleAddSupplierSlot}
          onAdvanceContractStage={handleAdvanceContractStage}
          onLoadSampleOrders={() => handleLoadSampleContracts('partner')}
          onUploadKybDoc={handleUploadKybDoc}
          onVerifyKybDoc={handleVerifyKybDoc}
          onSaveProfile={handleSavePartnerProfile}
          onOpenPublicStorefront={() => {
            setViewingPublicStorefront(true);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onLogout={handleLogout}
        />
      ) : (
        <>
          <Navbar
            activeSession={activeSession}
            onOpenBuyerLogin={() => {
              setPendingRfqIntent(null);
              setLoginModalTab('login');
              setLoginModalMode('buyer');
            }}
            onOpenPartnerLogin={() => {
              setPendingRfqIntent(null);
              setLoginModalTab('login');
              setLoginModalMode('partner');
            }}
            onOpenBuyerConsole={() => {
              setViewingPublicStorefront(false);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenPartnerConsole={() => {
              setViewingPublicStorefront(false);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onLogout={handleLogout}
          />

          <main>
            <HeroSection
              commodities={commodities}
              totalAvailableStock={totalAvailableStock}
              lockedContractsCount={lockedAllocations.length}
              searchQuery={searchQuery}
              searchMode={searchMode}
              activeCategory={activeCategory}
              onSearchChange={setSearchQuery}
              onSearchModeChange={setSearchMode}
              onSearchSubmit={() => scrollToSection('katalog')}
              onQuickSearch={handleQuickSearch}
              onSelectCategory={handleSelectCategoryFromSidebar}
              onStartRfq={handleStartRfqFromHero}
            />

            <CatalogSection
              commodities={displayedCommodities}
              totalCount={commodities.length}
              activeCategory={activeCategory}
              searchQuery={searchQuery}
              searchMode={searchMode}
              sortBy={sortBy}
              onCategoryChange={setActiveCategory}
              onSortChange={setSortBy}
              onViewDetail={(item) => setDetailCommodityId(item.id)}
              onQuickRfq={(id) => handleQuickRfq(id, 'catalog')}
              onResetFilters={() => {
                setActiveCategory('Semua');
                setSearchQuery('');
                setSearchMode('products');
                setSortBy('recommended');
              }}
            />

            <KybSection />

            <RfqSection
              commodities={commodities}
              selectedCommodityId={selectedCommodityId}
              volumeInput={volumeInput}
              timeline={timeline}
              port={port}
              priority={priority}
              formError={formError}
              matchResult={matchResult}
              lockedAllocations={lockedAllocations}
              isBuyerAuthenticated={isBuyerAuthenticated}
              onCommodityChange={(id) => {
                setSelectedCommodityId(id);
                setMatchResult(null);
                setFormError(null);
              }}
              onVolumeChange={setVolumeInput}
              onTimelineChange={setTimeline}
              onPortChange={setPort}
              onPriorityChange={handlePriorityChange}
              onSubmitMatch={handlePublicRfqSubmit}
              onLockAllocation={handlePublicLockAllocation}
              onResetSimulations={handleResetSimulations}
            />
          </main>

          <Footer />
        </>
      )}

      <ProductDetailModal
        commodity={detailCommodity}
        onClose={() => setDetailCommodityId(null)}
        onRequestRfq={(id) => handleQuickRfq(id, 'detail')}
      />

      <LoginModal
        mode={loginModalMode}
        initialTab={loginModalTab}
        contextMessage={
          loginModalMode === 'buyer' && pendingRfqIntent
            ? pendingRfqIntent.commodityName
              ? pendingRfqIntent.autoMatch
                ? t.login.rfqBannerAutoMatch(pendingRfqIntent.commodityName)
                : t.login.rfqBannerWithCommodity(pendingRfqIntent.commodityName)
              : t.login.rfqBannerDefault
            : null
        }
        accounts={registeredAccounts}
        onClose={() => {
          setLoginModalMode(null);
          setPendingRfqIntent(null);
        }}
        onSwitchMode={(nextMode) => {
          setLoginModalMode(nextMode);
          setLoginModalTab('login');
        }}
        onGoogleSignIn={handleGoogleSignIn}
        onLogin={handleLogin}
        onSignUp={handleSignUp}
      />

      <Toast message={toastMessage} />
    </div>
  );
}
