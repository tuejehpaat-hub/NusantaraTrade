import { useState, type FormEvent } from 'react';
import {
  Check,
  ChevronDown,
  Pencil,
  Plus,
  Search,
  Warehouse,
  X,
} from 'lucide-react';
import {
  CATEGORIES,
  type Commodity,
  type CommodityCategory,
} from '../../data/commodities';
import { formatUsd } from '../../utils/matching';
import {
  filterSupplierInventory,
  flattenSupplierInventory,
  LOW_STOCK_THRESHOLD_TON,
} from '../../utils/partnerConsole';
import { translateCategory } from '../../utils/i18n';
import { useI18n } from '../../context/I18nContext';

interface PartnerInventoryViewProps {
  commodities: Commodity[];
  isAuditor: boolean;
  openAddModalSignal: number;
  onUpdateSlot: (
    commodityId: string,
    supplierId: string,
    updates: { maxCap: number; pricePerTon: number },
  ) => string | null;
  onAddSlot: (
    commodityId: string,
    slot: { region: string; maxCap: number; pricePerTon: number },
  ) => string | null;
}

const REGION_OPTIONS = [
  'Sentra Timur',
  'Sentra Barat',
  'Sentra Utara',
  'Sentra Selatan',
  'Sentra Tengah',
];

export function PartnerInventoryView({
  commodities,
  isAuditor,
  openAddModalSignal,
  onUpdateSlot,
  onAddSlot,
}: PartnerInventoryViewProps) {
  const { locale, t } = useI18n();
  const [category, setCategory] = useState<CommodityCategory>('Semua');
  const [searchQuery, setSearchQuery] = useState('');
  const [editingKey, setEditingKey] = useState<string | null>(null);
  const [editCap, setEditCap] = useState('');
  const [editPrice, setEditPrice] = useState('');
  const [editError, setEditError] = useState<string | null>(null);

  const [addModalOpen, setAddModalOpen] = useState(false);
  const [lastSignal, setLastSignal] = useState(openAddModalSignal);
  const [newCommodityId, setNewCommodityId] = useState(commodities[0]?.id ?? '');
  const [newRegion, setNewRegion] = useState(REGION_OPTIONS[0]);
  const [newCap, setNewCap] = useState('20');
  const [newPrice, setNewPrice] = useState('8400');
  const [addError, setAddError] = useState<string | null>(null);

  if (openAddModalSignal !== lastSignal) {
    setLastSignal(openAddModalSignal);
    setAddModalOpen(true);
    setAddError(null);
  }

  const allRows = flattenSupplierInventory(commodities);
  const filteredRows = filterSupplierInventory(allRows, category, searchQuery);

  function startEdit(commodityId: string, supplierId: string, cap: number, price: number) {
    setEditingKey(`${commodityId}:${supplierId}`);
    setEditCap(String(cap));
    setEditPrice(String(price));
    setEditError(null);
  }

  function cancelEdit() {
    setEditingKey(null);
    setEditError(null);
  }

  function saveEdit(commodityId: string, supplierId: string) {
    const error = onUpdateSlot(commodityId, supplierId, {
      maxCap: Number(editCap),
      pricePerTon: Number(editPrice),
    });
    if (error) {
      setEditError(error);
      return;
    }
    setEditingKey(null);
    setEditError(null);
  }

  function handleAddSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const error = onAddSlot(newCommodityId, {
      region: newRegion,
      maxCap: Number(newCap),
      pricePerTon: Number(newPrice),
    });
    if (error) {
      setAddError(error);
      return;
    }
    setAddError(null);
    setAddModalOpen(false);
    setNewCap('20');
  }

  function openAddDialog() {
    const defaultCommodity = commodities[0];
    if (defaultCommodity) {
      setNewCommodityId(defaultCommodity.id);
      setNewPrice(String(defaultCommodity.priceFobPerTon));
    }
    setAddError(null);
    setAddModalOpen(true);
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="font-display text-2xl font-extrabold tracking-tight text-slate-900">
            {t.partner.inventory.title}
          </h1>
          <p className="mt-1 text-sm text-slate-600 tabular-nums">
            {t.partner.inventory.subtitle}
          </p>
        </div>

        <button
          type="button"
          onClick={openAddDialog}
          className="inline-flex min-h-[40px] shrink-0 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-lg bg-indo-red px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-indo-red-dark"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span>{t.partner.inventory.addBatchBtn}</span>
        </button>
      </div>

      {/* Filter Toolbar */}
      <div className="flex flex-col justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 md:flex-row md:items-center">
        <div className="relative flex-1 md:max-w-sm">
          <label htmlFor="partner-inventory-search" className="sr-only">
            {t.partner.inventory.searchPlaceholder}
          </label>
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            id="partner-inventory-search"
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t.partner.inventory.searchPlaceholder}
            className="min-h-[40px] w-full rounded-lg border border-slate-300 bg-white pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indo-red focus:outline-none focus:ring-2 focus:ring-indo-red/20"
          />
        </div>

        <div
          role="group"
          aria-label={t.partner.inventory.categoryFilterAria}
          className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1"
        >
          {CATEGORIES.map((cat) => {
            const isActive = category === cat;
            return (
              <button
                key={cat}
                type="button"
                aria-pressed={isActive}
                onClick={() => setCategory(cat)}
                className={`min-h-[34px] cursor-pointer whitespace-nowrap rounded-md px-3 text-xs font-semibold transition-colors ${
                  isActive
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {translateCategory(cat, locale)}
              </button>
            );
          })}
        </div>
      </div>

      {isAuditor && (
        <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs text-slate-600">
          {t.partner.inventory.auditorNotice}
        </div>
      )}

      {editError && (
        <p
          role="alert"
          className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-xs font-medium text-rose-700"
        >
          {editError}
        </p>
      )}

      {/* Inventory Data Grid */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
        {filteredRows.length === 0 ? (
          <div className="flex flex-col items-center justify-center px-6 py-14 text-center">
            <Warehouse className="h-9 w-9 text-slate-300" aria-hidden="true" />
            <h2 className="mt-3 font-display text-base font-bold text-slate-900">
              {t.catalog.emptyTitle}
            </h2>
            <p className="mt-1 text-sm text-slate-500">{t.catalog.emptyDesc}</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[780px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/80 text-xs font-semibold text-slate-500">
                  <th className="px-5 py-3">{t.buyer.overview.colCommodity}</th>
                  <th className="px-4 py-3">{t.partner.inventory.colSupplier}</th>
                  <th className="px-4 py-3 text-right">{t.partner.inventory.colScore}</th>
                  <th className="px-4 py-3 text-right">{t.partner.inventory.colStock}</th>
                  <th className="px-4 py-3 text-right">{t.partner.inventory.colFob}</th>
                  <th className="px-5 py-3 text-right">{t.partner.inventory.colAction}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredRows.map((row) => {
                  const key = `${row.commodityId}:${row.supplierId}`;
                  const isEditing = editingKey === key;
                  const isLow = row.maxCap <= LOW_STOCK_THRESHOLD_TON;

                  return (
                    <tr key={key} className="transition-colors hover:bg-slate-50/70">
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-3">
                          <img
                            src={row.imageUrl}
                            alt={row.imageAlt}
                            referrerPolicy="no-referrer"
                            className="h-10 w-12 shrink-0 rounded-md bg-slate-100 object-cover"
                          />
                          <div className="min-w-0">
                            <p className="truncate font-semibold text-slate-900">
                              {row.commodityName}
                            </p>
                            <p className="text-[11px] text-slate-500 tabular-nums">
                              {translateCategory(row.category, locale)} · HS {row.hsCode} · MOQ{' '}
                              {row.moq}T
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-4 py-3.5">
                        <p className="font-mono text-xs font-semibold text-slate-900 tabular-nums">
                          #{row.supplierId}
                        </p>
                        <p className="text-xs text-slate-500">{row.region}</p>
                      </td>

                      <td className="px-4 py-3.5 text-right font-mono text-xs font-semibold text-emerald-700 tabular-nums">
                        {row.score}
                      </td>

                      <td className="px-4 py-3.5 text-right">
                        {isEditing ? (
                          <input
                            type="number"
                            min={0}
                            max={5000}
                            aria-label={`${t.partner.inventory.colStock} ${row.supplierId}`}
                            value={editCap}
                            onChange={(e) => setEditCap(e.target.value)}
                            className="ml-auto block w-24 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-right font-mono text-xs text-slate-900 tabular-nums focus:border-indo-red focus:outline-none focus:ring-2 focus:ring-indo-red/20"
                          />
                        ) : (
                          <div>
                            <span
                              className={`font-mono text-xs font-bold tabular-nums ${
                                row.maxCap === 0
                                  ? 'text-rose-700'
                                  : isLow
                                    ? 'text-amber-700'
                                    : 'text-slate-900'
                              }`}
                            >
                              {row.maxCap} T
                            </span>
                            {row.maxCap === 0 && (
                              <p className="text-[11px] text-rose-600">
                                {t.partner.inventory.statusEmpty}
                              </p>
                            )}
                            {row.maxCap > 0 && isLow && (
                              <p className="text-[11px] text-amber-600">
                                {t.partner.inventory.statusLow}
                              </p>
                            )}
                          </div>
                        )}
                      </td>

                      <td className="px-4 py-3.5 text-right">
                        {isEditing ? (
                          <input
                            type="number"
                            min={1}
                            max={250000}
                            aria-label={`${t.partner.inventory.colFob} ${row.supplierId}`}
                            value={editPrice}
                            onChange={(e) => setEditPrice(e.target.value)}
                            className="ml-auto block w-28 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-right font-mono text-xs text-slate-900 tabular-nums focus:border-indo-red focus:outline-none focus:ring-2 focus:ring-indo-red/20"
                          />
                        ) : (
                          <span className="font-mono text-xs font-semibold text-slate-900 tabular-nums">
                            {formatUsd(row.pricePerTon)}
                          </span>
                        )}
                      </td>

                      <td className="px-5 py-3.5 text-right">
                        {isEditing ? (
                          <div className="inline-flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => saveEdit(row.commodityId, row.supplierId)}
                              aria-label={`${t.partner.inventory.saveBtn} ${row.supplierId}`}
                              className="inline-flex min-h-[34px] cursor-pointer items-center gap-1 rounded-lg bg-indo-red px-2.5 text-xs font-semibold text-white transition-colors hover:bg-indo-red-dark"
                            >
                              <Check className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>{t.partner.inventory.saveBtn}</span>
                            </button>
                            <button
                              type="button"
                              onClick={cancelEdit}
                              aria-label={t.partner.inventory.cancelBtn}
                              className="inline-flex h-[34px] w-[34px] cursor-pointer items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-600 hover:bg-slate-50"
                            >
                              <X className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() =>
                              startEdit(row.commodityId, row.supplierId, row.maxCap, row.pricePerTon)
                            }
                            aria-label={`${t.partner.inventory.editBtn} ${row.commodityName} ${row.supplierId}`}
                            className="inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-300 bg-white px-3 text-xs font-semibold text-slate-700 transition-colors hover:border-slate-900 hover:text-slate-900"
                          >
                            <Pencil className="h-3 w-3" aria-hidden="true" />
                            <span>{t.partner.inventory.editBtn}</span>
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Add Warehouse Batch Modal */}
      {addModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm"
          role="presentation"
          onClick={(e) => {
            if (e.target === e.currentTarget) setAddModalOpen(false);
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="add-slot-title"
            className="relative w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setAddModalOpen(false)}
              aria-label={t.partner.inventory.cancelBtn}
              className="absolute right-4 top-4 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            <h2 id="add-slot-title" className="font-display text-lg font-extrabold text-slate-900">
              {t.partner.inventory.addModalTitle}
            </h2>
            <p className="mt-1 text-xs text-slate-500">{t.partner.inventory.addModalSubtitle}</p>

            <form onSubmit={handleAddSubmit} className="mt-5 space-y-4" noValidate>
              <div>
                <label
                  htmlFor="slot-commodity"
                  className="mb-1 block text-xs font-bold text-slate-700"
                >
                  {t.partner.inventory.commodityLabel}
                </label>
                <div className="relative">
                  <select
                    id="slot-commodity"
                    value={newCommodityId}
                    onChange={(e) => {
                      const nextId = e.target.value;
                      setNewCommodityId(nextId);
                      const found = commodities.find((c) => c.id === nextId);
                      if (found) setNewPrice(String(found.priceFobPerTon));
                    }}
                    className="min-h-[42px] w-full appearance-none rounded-lg border border-slate-300 bg-white py-2 pl-3.5 pr-10 text-sm text-slate-900 focus:border-indo-red focus:outline-none focus:ring-2 focus:ring-indo-red/20"
                  >
                    {commodities.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name} (HS {c.hsCode})
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                    aria-hidden="true"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="slot-region"
                  className="mb-1 block text-xs font-bold text-slate-700"
                >
                  {t.partner.inventory.regionLabel}
                </label>
                <div className="relative">
                  <select
                    id="slot-region"
                    value={newRegion}
                    onChange={(e) => setNewRegion(e.target.value)}
                    className="min-h-[42px] w-full appearance-none rounded-lg border border-slate-300 bg-white py-2 pl-3.5 pr-10 text-sm text-slate-900 focus:border-indo-red focus:outline-none focus:ring-2 focus:ring-indo-red/20"
                  >
                    {REGION_OPTIONS.map((reg) => (
                      <option key={reg} value={reg}>
                        {reg}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                    aria-hidden="true"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="slot-cap"
                    className="mb-1 block text-xs font-bold text-slate-700"
                  >
                    {t.partner.inventory.capacityLabel}
                  </label>
                  <input
                    id="slot-cap"
                    type="number"
                    min={1}
                    max={5000}
                    value={newCap}
                    onChange={(e) => setNewCap(e.target.value)}
                    className="min-h-[42px] w-full rounded-lg border border-slate-300 px-3 py-2 font-mono text-sm text-slate-900 tabular-nums focus:border-indo-red focus:outline-none focus:ring-2 focus:ring-indo-red/20"
                  />
                </div>
                <div>
                  <label
                    htmlFor="slot-price"
                    className="mb-1 block text-xs font-bold text-slate-700"
                  >
                    {t.partner.inventory.priceLabel}
                  </label>
                  <input
                    id="slot-price"
                    type="number"
                    min={1}
                    max={250000}
                    value={newPrice}
                    onChange={(e) => setNewPrice(e.target.value)}
                    className="min-h-[42px] w-full rounded-lg border border-slate-300 px-3 py-2 font-mono text-sm text-slate-900 tabular-nums focus:border-indo-red focus:outline-none focus:ring-2 focus:ring-indo-red/20"
                  />
                </div>
              </div>

              {addError && (
                <p role="alert" className="text-xs font-medium text-rose-700">
                  {addError}
                </p>
              )}

              <div className="flex items-center gap-2.5 pt-2">
                <button
                  type="submit"
                  className="min-h-[42px] flex-1 cursor-pointer rounded-lg bg-indo-red px-4 text-sm font-bold text-white transition-colors hover:bg-indo-red-dark"
                >
                  {t.partner.inventory.addSubmitBtn}
                </button>
                <button
                  type="button"
                  onClick={() => setAddModalOpen(false)}
                  className="min-h-[42px] cursor-pointer rounded-lg border border-slate-300 bg-white px-4 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                >
                  {t.partner.inventory.cancelBtn}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
