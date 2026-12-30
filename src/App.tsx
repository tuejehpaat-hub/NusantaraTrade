/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useMemo, useRef, useState } from 'react';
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
  getStageDefinition,
} from './utils/buyerConsole';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { CatalogSection } from './components/CatalogSection';
import { KybSection } from './components/KybSection';
import { RfqSection } from './components/RfqSection';
import { Footer } from './components/Footer';
import { LoginModal, type LoginMode } from './components/LoginModal';
import { ProductDetailModal } from './components/ProductDetailModal';
import { Toast } from './components/Toast';
import { BuyerConsole } from './components/buyer/BuyerConsole';
import type { BuyerTab } from './components/buyer/BuyerOverviewView';

const STORAGE_KEY_COMMODITIES = 'nusantaratrade_commodities_v2';
const STORAGE_KEY_CONTRACTS = 'nusantaratrade_contracts_v1';
const STORAGE_KEY_SESSION = 'nusantaratrade_session_v1';
const STORAGE_KEY_FAVORITES = 'nusantaratrade_favorites_v1';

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
    return {
      ...base,
      suppliers: base.suppliers.map((sup) => {
        const savedSup = match.suppliers.find((s) => s.id === sup.id);
        return savedSup && typeof savedSup.maxCap === 'number'
          ? { ...sup, maxCap: Math.max(0, savedSup.maxCap) }
          : sup;
      }),
    };
  });
}

const BUYER_ROLE: PartnerRole = 'Pembeli Internasional (Buyer)';

export default function App() {
  const [commodities, setCommodities] = useState<Commodity[]>(loadCommoditiesWithMetadata);
  const [lockedAllocations, setLockedAllocations] = useState<LockedAllocation[]>(() =>
    loadFromStorage<LockedAllocation[]>(STORAGE_KEY_CONTRACTS, []),
  );
  const [activeSession, setActiveSession] = useState<{ role: PartnerRole; email: string } | null>(
    () => loadFromStorage(STORAGE_KEY_SESSION, null),
  );
  const [favoriteIds, setFavoriteIds] = useState<string[]>(() =>
    loadFromStorage<string[]>(STORAGE_KEY_FAVORITES, []),
  );
  const [viewingPublicStorefront, setViewingPublicStorefront] = useState(false);
  const [buyerTab, setBuyerTab] = useState<BuyerTab>('overview');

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

  const isBuyerConsoleActive =
    activeSession?.role === BUYER_ROLE && !viewingPublicStorefront;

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

  function handleQuickRfq(commodityId: string) {
    setDetailCommodityId(null);
    setSelectedCommodityId(commodityId);
    setFormError(null);
    setMatchResult(null);
    if (isBuyerConsoleActive) {
      setBuyerTab('rfq');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      scrollToSection('rfq');
    }
    showToast('Komoditas dipilih di formulir RFQ.');
  }

  function handleSubmitMatch() {
    const commodity = commodities.find((c) => c.id === selectedCommodityId);
    if (!commodity) {
      setFormError('Pilih komoditas yang valid.');
      return;
    }

    const parsedVolume = Number(volumeInput);
    const { result, error } = matchRfq(commodity, parsedVolume, priority, timeline, port);
    if (error || !result) {
      setFormError(error ?? 'Permintaan tidak dapat diproses.');
      setMatchResult(null);
      return;
    }

    setFormError(null);
    setMatchResult(result);
    showToast('Pencocokan otomatis selesai.');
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
    showToast(`Draf kontrak ${contractCode} dibuat & stok dikunci.`);
    return newId;
  }

  function handleAdvanceContractStage(contractId: string) {
    const target = lockedAllocations.find((c) => c.id === contractId);
    if (!target) return;
    const current = getContractStage(target);
    const next = getNextContractStage(current);
    if (!next) return;
    const nextDef = getStageDefinition(next);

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
    showToast(`${target.contractCode} diperbarui ke tahap ${nextDef.label}.`);
  }

  function handleLoadSampleContracts() {
    setLockedAllocations((prev) => {
      const existingCodes = new Set(prev.map((c) => c.contractCode));
      const samples = createSampleBuyerContracts().filter(
        (s) => !existingCodes.has(s.contractCode),
      );
      if (samples.length === 0) return prev;
      return [...samples, ...prev];
    });
    showToast('2 contoh kontrak dimuat ke Buyer Console.');
  }

  function handleToggleFavorite(commodityId: string) {
    const exists = favoriteIds.includes(commodityId);
    setFavoriteIds((prev) =>
      prev.includes(commodityId)
        ? prev.filter((id) => id !== commodityId)
        : [...prev, commodityId],
    );
    showToast(exists ? 'Dihapus dari daftar favorit.' : 'Disimpan ke daftar favorit.');
  }

  function handleResetSimulations() {
    setCommodities(INITIAL_COMMODITIES);
    setLockedAllocations([]);
    setMatchResult(null);
    setFormError(null);
    showToast('Stok simulasi berhasil dikembalikan ke awal.');
  }

  function handleLogin(payload: { role: PartnerRole; email: string }) {
    setActiveSession(payload);
    setLoginModalMode(null);
    if (payload.role === BUYER_ROLE) {
      setViewingPublicStorefront(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      showToast('Selamat datang di Buyer Console.');
    } else {
      showToast(`Simulasi masuk berhasil sebagai ${payload.role}.`);
    }
  }

  function handleLogout() {
    setActiveSession(null);
    setViewingPublicStorefront(false);
    showToast('Anda keluar dari sesi akun.');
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
          onLoadSampleContracts={handleLoadSampleContracts}
          onToggleFavorite={handleToggleFavorite}
          onViewCommodityDetail={(item) => setDetailCommodityId(item.id)}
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
            onOpenBuyerLogin={() => setLoginModalMode('buyer')}
            onOpenPartnerLogin={() => setLoginModalMode('partner')}
            onOpenBuyerConsole={() => {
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
              onQuickRfq={handleQuickRfq}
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
            />
          </main>

          <Footer />
        </>
      )}

      <ProductDetailModal
        commodity={detailCommodity}
        onClose={() => setDetailCommodityId(null)}
        onRequestRfq={handleQuickRfq}
      />

      <LoginModal
        mode={loginModalMode}
        onClose={() => setLoginModalMode(null)}
        onSwitchMode={(nextMode) => setLoginModalMode(nextMode)}
        onLogin={handleLogin}
      />

      <Toast message={toastMessage} />
    </div>
  );
}
