import { useState } from 'react';
import {
  Building2,
  ClipboardList,
  Globe,
  LayoutDashboard,
  LogOut,
  Menu,
  Plus,
  ShieldCheck,
  Warehouse,
  X,
} from 'lucide-react';
import type { Commodity, LockedAllocation, PartnerRole } from '../../data/commodities';
import {
  computePartnerSummary,
  type KybDocumentRecord,
  type PartnerProfile,
  type PartnerTab,
} from '../../utils/partnerConsole';
import { translateRoleShort } from '../../utils/i18n';
import { useI18n } from '../../context/I18nContext';
import { LanguageSwitcher } from '../LanguageSwitcher';
import { PartnerOverviewView } from './PartnerOverviewView';
import { PartnerInventoryView } from './PartnerInventoryView';
import { PartnerOrdersView } from './PartnerOrdersView';
import { PartnerKybView } from './PartnerKybView';
import { PartnerProfileView } from './PartnerProfileView';

interface PartnerConsoleProps {
  partnerEmail: string;
  partnerRole: PartnerRole;
  companyName?: string;
  activeTab: PartnerTab;
  onTabChange: (tab: PartnerTab) => void;
  commodities: Commodity[];
  contracts: LockedAllocation[];
  kybDocs: KybDocumentRecord[];
  profile: PartnerProfile;
  onUpdateSlot: (
    commodityId: string,
    supplierId: string,
    updates: { maxCap: number; pricePerTon: number },
  ) => string | null;
  onAddSlot: (
    commodityId: string,
    slot: { region: string; maxCap: number; pricePerTon: number },
  ) => string | null;
  onAdvanceContractStage: (contractId: string) => void;
  onLoadSampleOrders: () => void;
  onUploadKybDoc: (docId: string) => void;
  onVerifyKybDoc: (docId: string) => void;
  onSaveProfile: (next: PartnerProfile) => void;
  onOpenPublicStorefront: () => void;
  onLogout: () => void;
}

export function PartnerConsole({
  partnerEmail,
  partnerRole,
  companyName,
  activeTab,
  onTabChange,
  commodities,
  contracts,
  kybDocs,
  profile,
  onUpdateSlot,
  onAddSlot,
  onAdvanceContractStage,
  onLoadSampleOrders,
  onUploadKybDoc,
  onVerifyKybDoc,
  onSaveProfile,
  onOpenPublicStorefront,
  onLogout,
}: PartnerConsoleProps) {
  const { locale, t } = useI18n();
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);
  const [addModalSignal, setAddModalSignal] = useState(0);

  const navItems: Array<{ tab: PartnerTab; label: string; icon: typeof LayoutDashboard }> = [
    { tab: 'overview', label: t.partner.tabs.overview, icon: LayoutDashboard },
    { tab: 'inventory', label: t.partner.tabs.inventory, icon: Warehouse },
    { tab: 'orders', label: t.partner.tabs.orders, icon: ClipboardList },
    { tab: 'kyb', label: t.partner.tabs.kyb, icon: ShieldCheck },
    { tab: 'profile', label: t.partner.tabs.profile, icon: Building2 },
  ];

  const summary = computePartnerSummary(commodities, contracts);
  const activeNav = navItems.find((item) => item.tab === activeTab) ?? navItems[0];
  const displayName = companyName || profile.companyName || partnerEmail.split('@')[0] || 'Mitra';
  const roleLabel = translateRoleShort(partnerRole, locale);
  const isAuditor = partnerRole === 'Auditor / Regulator';

  function navigateTab(tab: PartnerTab) {
    onTabChange(tab);
    setMobileDrawerOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleSelectOrder(contractId: string) {
    setSelectedOrderId(contractId);
    navigateTab('orders');
  }

  function handleQuickAddStock() {
    navigateTab('inventory');
    setAddModalSignal((n) => n + 1);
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
          <p className="mt-1 text-xs font-medium text-slate-500">
            {t.partner.consoleName} · {roleLabel}
          </p>
        </div>

        <nav aria-label={t.partner.menuAria} className="flex-1 space-y-1 p-3">
          {navItems.map(({ tab, label, icon: Icon }) => {
            const isActive = activeTab === tab;
            const count =
              tab === 'orders'
                ? contracts.length
                : tab === 'inventory'
                  ? summary.totalWarehouseSlots
                  : null;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => navigateTab(tab)}
                aria-current={isActive ? 'page' : undefined}
                className={`flex min-h-[42px] w-full cursor-pointer items-center justify-between gap-2.5 rounded-lg px-3 py-2 text-sm font-semibold transition-colors ${
                  isActive
                    ? 'bg-slate-900 text-white'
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
                      isActive ? 'text-slate-300' : 'text-slate-500'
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
            <LanguageSwitcher compact={false} id="partner-drawer-lang" className="w-full" />
          )}

          <button
            type="button"
            onClick={onOpenPublicStorefront}
            className="flex min-h-[40px] w-full cursor-pointer items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-900"
          >
            <Globe className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{t.partner.backToStorefront}</span>
          </button>

          <div className="flex items-center justify-between gap-2 rounded-lg bg-slate-50 px-3 py-2.5">
            <div className="min-w-0">
              <p className="truncate text-xs font-bold text-slate-900">{displayName}</p>
              <p className="truncate text-[11px] text-slate-500">{partnerEmail}</p>
            </div>
            <button
              type="button"
              onClick={onLogout}
              aria-label={t.partner.logoutAria}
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
                aria-label={t.partner.closeDrawerAria}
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
                aria-label={t.partner.openDrawerAria}
                className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg text-slate-700 hover:bg-slate-100 lg:hidden"
              >
                <Menu className="h-5 w-5" aria-hidden="true" />
              </button>
              <div className="flex min-w-0 items-center gap-2 text-sm">
                <span className="hidden text-slate-500 sm:inline">{t.partner.consoleName}</span>
                <span className="hidden text-slate-300 sm:inline" aria-hidden="true">
                  /
                </span>
                <span className="truncate font-display font-bold text-slate-900">
                  {activeNav.label}
                </span>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <LanguageSwitcher compact id="partner-topbar-lang" />
              <button
                type="button"
                onClick={onOpenPublicStorefront}
                className="hidden min-h-[36px] cursor-pointer items-center whitespace-nowrap rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-slate-400 hover:bg-slate-50 sm:inline-flex"
              >
                {t.partner.publicCatalogBtn}
              </button>
              {activeTab !== 'overview' && activeTab !== 'inventory' && (
                <button
                  type="button"
                  onClick={handleQuickAddStock}
                  className="inline-flex min-h-[36px] cursor-pointer items-center gap-1 whitespace-nowrap rounded-lg bg-indo-red px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-indo-red-dark"
                >
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t.partner.addStockShortBtn}</span>
                </button>
              )}
            </div>
          </header>

          <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
            {activeTab === 'overview' && (
              <PartnerOverviewView
                partnerEmail={partnerEmail}
                partnerRole={partnerRole}
                companyName={displayName}
                commodities={commodities}
                contracts={contracts}
                kybDocs={kybDocs}
                onNavigateTab={navigateTab}
                onSelectOrder={handleSelectOrder}
                onLoadSampleOrders={onLoadSampleOrders}
              />
            )}

            {activeTab === 'inventory' && (
              <PartnerInventoryView
                commodities={commodities}
                isAuditor={isAuditor}
                openAddModalSignal={addModalSignal}
                onUpdateSlot={onUpdateSlot}
                onAddSlot={onAddSlot}
              />
            )}

            {activeTab === 'orders' && (
              <PartnerOrdersView
                contracts={contracts}
                selectedOrderId={selectedOrderId}
                onSelectOrder={setSelectedOrderId}
                onAdvanceStage={onAdvanceContractStage}
                onLoadSampleOrders={onLoadSampleOrders}
              />
            )}

            {activeTab === 'kyb' && (
              <PartnerKybView
                partnerRole={partnerRole}
                avgTrustScore={summary.avgTrustScore}
                kybDocs={kybDocs}
                onUploadDoc={onUploadKybDoc}
                onVerifyDoc={onVerifyKybDoc}
              />
            )}

            {activeTab === 'profile' && (
              <PartnerProfileView
                profile={profile}
                partnerEmail={partnerEmail}
                onSaveProfile={onSaveProfile}
              />
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
