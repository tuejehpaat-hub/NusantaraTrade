import { useState } from 'react';
import {
  FileSpreadsheet,
  FileText,
  Globe,
  Heart,
  LayoutDashboard,
  LogOut,
  Menu,
  PackageSearch,
  ShieldCheck,
  X,
} from 'lucide-react';
import type { Commodity, LockedAllocation } from '../../data/commodities';
import type { MatchingPriority, RfqMatchResult } from '../../utils/matching';
import { useI18n } from '../../context/I18nContext';
import { LanguageSwitcher } from '../LanguageSwitcher';
import { BuyerOverviewView, type BuyerTab } from './BuyerOverviewView';
import { BuyerCatalogView } from './BuyerCatalogView';
import { BuyerRfqView } from './BuyerRfqView';
import { BuyerContractsView } from './BuyerContractsView';
import { BuyerDocumentsView } from './BuyerDocumentsView';
import { BuyerFavoritesView } from './BuyerFavoritesView';

interface BuyerConsoleProps {
  buyerEmail: string;
  activeTab: BuyerTab;
  onTabChange: (tab: BuyerTab) => void;
  commodities: Commodity[];
  contracts: LockedAllocation[];
  favoriteIds: string[];
  selectedCommodityId: string;
  volumeInput: string;
  timeline: string;
  port: string;
  priority: MatchingPriority;
  formError: string | null;
  matchResult: RfqMatchResult | null;
  onCommodityChange: (id: string) => void;
  onVolumeChange: (val: string) => void;
  onTimelineChange: (val: string) => void;
  onPortChange: (val: string) => void;
  onPriorityChange: (priority: MatchingPriority) => void;
  onSubmitMatch: () => void;
  onLockAllocation: () => string | null;
  onResetSimulations: () => void;
  onAdvanceContractStage: (contractId: string) => void;
  onLoadSampleContracts: () => void;
  onToggleFavorite: (commodityId: string) => void;
  onViewCommodityDetail: (commodity: Commodity) => void;
  onOpenPublicStorefront: () => void;
  onLogout: () => void;
}

export function BuyerConsole({
  buyerEmail,
  activeTab,
  onTabChange,
  commodities,
  contracts,
  favoriteIds,
  selectedCommodityId,
  volumeInput,
  timeline,
  port,
  priority,
  formError,
  matchResult,
  onCommodityChange,
  onVolumeChange,
  onTimelineChange,
  onPortChange,
  onPriorityChange,
  onSubmitMatch,
  onLockAllocation,
  onResetSimulations,
  onAdvanceContractStage,
  onLoadSampleContracts,
  onToggleFavorite,
  onViewCommodityDetail,
  onOpenPublicStorefront,
  onLogout,
}: BuyerConsoleProps) {
  const { t } = useI18n();
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [selectedContractId, setSelectedContractId] = useState<string | null>(null);
  const [docContractFilterId, setDocContractFilterId] = useState<string | null>(null);

  const navItems: Array<{ tab: BuyerTab; label: string; icon: typeof LayoutDashboard }> = [
    { tab: 'overview', label: t.buyer.tabs.overview, icon: LayoutDashboard },
    { tab: 'catalog', label: t.buyer.tabs.catalog, icon: PackageSearch },
    { tab: 'rfq', label: t.buyer.tabs.rfq, icon: FileSpreadsheet },
    { tab: 'contracts', label: t.buyer.tabs.contracts, icon: ShieldCheck },
    { tab: 'documents', label: t.buyer.tabs.documents, icon: FileText },
    { tab: 'favorites', label: t.buyer.tabs.favorites, icon: Heart },
  ];

  const activeNav = navItems.find((item) => item.tab === activeTab) ?? navItems[0];
  const displayName = buyerEmail.split('@')[0] || 'Buyer';

  function navigateTab(tab: BuyerTab) {
    onTabChange(tab);
    setMobileDrawerOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleStartRfq(commodityId: string) {
    onCommodityChange(commodityId);
    navigateTab('rfq');
  }

  function handleSelectContract(contractId: string) {
    setSelectedContractId(contractId);
    navigateTab('contracts');
  }

  function handleLockAndTrack() {
    const newId = onLockAllocation();
    if (newId) {
      setSelectedContractId(newId);
      navigateTab('contracts');
    }
  }

  function handleOpenDocuments(contractId: string) {
    setDocContractFilterId(contractId);
    navigateTab('documents');
  }

  function renderSidebarContent(isDrawer: boolean) {
    return (
      <div className="flex h-full flex-col">
        <div className="border-b border-slate-200 px-5 py-5">
          <button
            type="button"
            onClick={onOpenPublicStorefront}
            className="cursor-pointer text-left font-display text-xl font-extrabold tracking-tight text-slate-900"
          >
            Nusantara<span className="text-indo-red">Trade</span>
          </button>
          <p className="mt-1 text-xs font-medium text-slate-500">{t.buyer.consoleName}</p>
        </div>

        <nav aria-label={t.buyer.menuAria} className="flex-1 space-y-1 p-3">
          {navItems.map(({ tab, label, icon: Icon }) => {
            const isActive = activeTab === tab;
            const count =
              tab === 'contracts'
                ? contracts.length
                : tab === 'favorites'
                  ? favoriteIds.length
                  : null;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => navigateTab(tab)}
                aria-current={isActive ? 'page' : undefined}
                className={`flex min-h-[42px] w-full cursor-pointer items-center justify-between gap-2.5 rounded-lg px-3 py-2 text-sm font-semibold transition-colors ${
                  isActive
                    ? 'bg-indo-red text-white'
                    : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                <span className="flex min-w-0 items-center gap-2.5">
                  <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span className="truncate">{label}</span>
                </span>
                {count !== null && count > 0 && (
                  <span
                    className={`font-mono text-xs tabular-nums ${
                      isActive ? 'text-white/90' : 'text-slate-500'
                    }`}
                  >
                    {count}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="space-y-2 border-t border-slate-200 p-3">
          {isDrawer && (
            <LanguageSwitcher compact={false} id="buyer-drawer-lang" className="w-full" />
          )}

          <button
            type="button"
            onClick={onOpenPublicStorefront}
            className="flex min-h-[40px] w-full cursor-pointer items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-900"
          >
            <Globe className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{t.buyer.backToStorefront}</span>
          </button>

          <div className="flex items-center justify-between gap-2 rounded-lg bg-slate-50 px-3 py-2.5">
            <div className="min-w-0">
              <p className="truncate text-xs font-bold text-slate-900">{displayName}</p>
              <p className="truncate text-[11px] text-slate-500">{buyerEmail}</p>
            </div>
            <button
              type="button"
              onClick={onLogout}
              aria-label={t.buyer.logoutAria}
              title={t.nav.logout}
              className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-white hover:text-indo-red"
            >
              <LogOut className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-indo-surface text-slate-900">
      <div className="fixed left-0 right-0 top-0 z-40 h-1 bg-indo-red" aria-hidden="true" />

      <div className="flex pt-1">
        <aside className="sticky top-1 hidden h-[calc(100vh-4px)] w-64 shrink-0 border-r border-slate-200 bg-white lg:block">
          {renderSidebarContent(false)}
        </aside>

        {mobileDrawerOpen && (
          <div className="fixed inset-0 z-50 flex lg:hidden">
            <div
              className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs"
              onClick={() => setMobileDrawerOpen(false)}
              aria-hidden="true"
            />
            <aside className="relative z-10 flex h-full w-72 max-w-[85vw] flex-col bg-white shadow-2xl">
              <button
                type="button"
                onClick={() => setMobileDrawerOpen(false)}
                aria-label={t.buyer.closeDrawerAria}
                className="absolute right-3 top-4 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
              {renderSidebarContent(true)}
            </aside>
          </div>
        )}

        <div className="flex min-w-0 flex-1 flex-col">
          <header className="sticky top-1 z-30 flex h-14 items-center justify-between gap-4 border-b border-slate-200 bg-white/95 px-4 backdrop-blur-md sm:px-6 lg:px-8">
            <div className="flex min-w-0 items-center gap-3">
              <button
                type="button"
                onClick={() => setMobileDrawerOpen(true)}
                aria-label={t.buyer.openDrawerAria}
                className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg text-slate-700 hover:bg-slate-100 lg:hidden"
              >
                <Menu className="h-5 w-5" aria-hidden="true" />
              </button>
              <div className="flex min-w-0 items-center gap-2 text-sm">
                <span className="hidden text-slate-500 sm:inline">{t.buyer.consoleName}</span>
                <span className="hidden text-slate-300 sm:inline" aria-hidden="true">
                  /
                </span>
                <span className="truncate font-display font-bold text-slate-900">
                  {activeNav.label}
                </span>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <LanguageSwitcher compact id="buyer-topbar-lang" />
              <button
                type="button"
                onClick={onOpenPublicStorefront}
                className="hidden min-h-[36px] cursor-pointer items-center whitespace-nowrap rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-slate-400 hover:bg-slate-50 sm:inline-flex"
              >
                {t.buyer.publicCatalogBtn}
              </button>
              {activeTab !== 'overview' && activeTab !== 'rfq' && (
                <button
                  type="button"
                  onClick={() => navigateTab('rfq')}
                  className="inline-flex min-h-[36px] cursor-pointer items-center whitespace-nowrap rounded-lg bg-indo-red px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-indo-red-dark"
                >
                  {t.buyer.newRfqShortBtn}
                </button>
              )}
            </div>
          </header>

          <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
            {activeTab === 'overview' && (
              <BuyerOverviewView
                buyerEmail={buyerEmail}
                commodities={commodities}
                contracts={contracts}
                favoriteIds={favoriteIds}
                onNavigateTab={navigateTab}
                onStartRfq={handleStartRfq}
                onSelectContract={handleSelectContract}
                onLoadSampleContracts={onLoadSampleContracts}
              />
            )}

            {activeTab === 'catalog' && (
              <BuyerCatalogView
                commodities={commodities}
                favoriteIds={favoriteIds}
                onToggleFavorite={onToggleFavorite}
                onViewDetail={onViewCommodityDetail}
                onStartRfq={handleStartRfq}
              />
            )}

            {activeTab === 'rfq' && (
              <BuyerRfqView
                commodities={commodities}
                selectedCommodityId={selectedCommodityId}
                volumeInput={volumeInput}
                timeline={timeline}
                port={port}
                priority={priority}
                formError={formError}
                matchResult={matchResult}
                onCommodityChange={onCommodityChange}
                onVolumeChange={onVolumeChange}
                onTimelineChange={onTimelineChange}
                onPortChange={onPortChange}
                onPriorityChange={onPriorityChange}
                onSubmitMatch={onSubmitMatch}
                onLockAllocationAndTrack={handleLockAndTrack}
              />
            )}

            {activeTab === 'contracts' && (
              <BuyerContractsView
                contracts={contracts}
                selectedContractId={selectedContractId}
                onSelectContract={setSelectedContractId}
                onAdvanceStage={onAdvanceContractStage}
                onLoadSampleContracts={onLoadSampleContracts}
                onResetSimulations={onResetSimulations}
                onCreateRfq={() => navigateTab('rfq')}
                onOpenDocuments={handleOpenDocuments}
              />
            )}

            {activeTab === 'documents' && (
              <BuyerDocumentsView
                contracts={contracts}
                initialContractId={docContractFilterId}
                onCreateRfq={() => navigateTab('rfq')}
                onLoadSampleContracts={onLoadSampleContracts}
              />
            )}

            {activeTab === 'favorites' && (
              <BuyerFavoritesView
                commodities={commodities}
                favoriteIds={favoriteIds}
                onToggleFavorite={onToggleFavorite}
                onStartRfq={handleStartRfq}
                onBrowseCatalog={() => navigateTab('catalog')}
              />
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
