import type {
  CommodityCategory,
  ContractStage,
  PartnerRole,
} from '../data/commodities';

export type AppLocale = 'id' | 'en' | 'zh';

export interface LocaleOption {
  code: AppLocale;
  shortLabel: string;
  nativeLabel: string;
  intlTag: string;
}

export const STORAGE_KEY_LOCALE = 'nusantaratrade_locale_v1';

export const SUPPORTED_LOCALES: LocaleOption[] = [
  { code: 'id', shortLabel: 'ID', nativeLabel: 'Bahasa Indonesia', intlTag: 'id-ID' },
  { code: 'en', shortLabel: 'EN', nativeLabel: 'English', intlTag: 'en-US' },
  { code: 'zh', shortLabel: '中文', nativeLabel: '中文 (简体)', intlTag: 'zh-CN' },
];

export function isSupportedLocale(value: string | null | undefined): value is AppLocale {
  return value === 'id' || value === 'en' || value === 'zh';
}

export function detectLocaleFromLanguageTag(tag: string | null | undefined): AppLocale {
  if (!tag) return 'en';
  const normalized = tag.trim().toLowerCase();
  if (!normalized) return 'en';
  if (normalized === 'id' || normalized.startsWith('id-') || normalized === 'in' || normalized.startsWith('in-')) {
    return 'id';
  }
  if (normalized === 'zh' || normalized.startsWith('zh-')) {
    return 'zh';
  }
  return 'en';
}

export function resolveInitialLocale(
  savedLocale: string | null | undefined,
  browserLanguages: readonly string[],
): AppLocale {
  if (isSupportedLocale(savedLocale)) {
    return savedLocale;
  }
  if (!browserLanguages || browserLanguages.length === 0) {
    return 'id';
  }
  for (const tag of browserLanguages) {
    const normalized = tag.trim().toLowerCase();
    if (!normalized) continue;
    if (normalized === 'id' || normalized.startsWith('id-') || normalized === 'in' || normalized.startsWith('in-')) {
      return 'id';
    }
    if (normalized === 'zh' || normalized.startsWith('zh-')) {
      return 'zh';
    }
    if (normalized === 'en' || normalized.startsWith('en-')) {
      return 'en';
    }
  }
  return detectLocaleFromLanguageTag(browserLanguages[0]);
}

export function getIntlTag(locale: AppLocale): string {
  return SUPPORTED_LOCALES.find((l) => l.code === locale)?.intlTag ?? 'en-US';
}

export function formatLocalizedDate(isoDate: string, locale: AppLocale): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return isoDate;
  return new Intl.DateTimeFormat(getIntlTag(locale), {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(date);
}

const CATEGORY_LABELS: Record<AppLocale, Record<CommodityCategory, string>> = {
  id: {
    Semua: 'Semua',
    Rempah: 'Rempah',
    'Produk Kelapa': 'Produk Kelapa',
    'Hasil Bumi': 'Hasil Bumi',
  },
  en: {
    Semua: 'All',
    Rempah: 'Spices',
    'Produk Kelapa': 'Coconut Products',
    'Hasil Bumi': 'Agri Goods',
  },
  zh: {
    Semua: '全部',
    Rempah: '香料',
    'Produk Kelapa': '椰子制品',
    'Hasil Bumi': '农产品',
  },
};

export function translateCategory(category: CommodityCategory, locale: AppLocale): string {
  return CATEGORY_LABELS[locale][category] ?? category;
}

const ROLE_LABELS: Record<AppLocale, Record<PartnerRole, string>> = {
  id: {
    'Pembeli Internasional (Buyer)': 'Pembeli Internasional (Buyer)',
    'Pemasok / Produsen Nasional': 'Pemasok / Produsen Nasional',
    'Auditor / Regulator': 'Auditor / Regulator',
  },
  en: {
    'Pembeli Internasional (Buyer)': 'International Buyer',
    'Pemasok / Produsen Nasional': 'National Supplier / Producer',
    'Auditor / Regulator': 'Auditor / Regulator',
  },
  zh: {
    'Pembeli Internasional (Buyer)': '国际采购商 (Buyer)',
    'Pemasok / Produsen Nasional': '印尼认证供应商',
    'Auditor / Regulator': '审核员 / 监管机构',
  },
};

export function translateRole(role: PartnerRole, locale: AppLocale): string {
  return ROLE_LABELS[locale][role] ?? role;
}

export function translateRoleShort(role: PartnerRole, locale: AppLocale): string {
  if (role === 'Auditor / Regulator') {
    return locale === 'id' ? 'Auditor & Regulator' : locale === 'zh' ? '审核与监管' : 'Auditor & Regulator';
  }
  return locale === 'id' ? 'Pemasok Nasional' : locale === 'zh' ? '认证供应商' : 'National Supplier';
}

const TIMELINE_LABELS: Record<AppLocale, Record<string, string>> = {
  id: {
    '14 Hari': 'Segera (14 Hari)',
    '30 Hari': 'Standar (30 Hari)',
    '60 Hari': 'Kontrak (60 Hari)',
  },
  en: {
    '14 Hari': 'Express (14 Days)',
    '30 Hari': 'Standard (30 Days)',
    '60 Hari': 'Contract (60 Days)',
  },
  zh: {
    '14 Hari': '加急 (14天)',
    '30 Hari': '标准 (30天)',
    '60 Hari': '合约 (60天)',
  },
};

export function translateTimelineOption(value: string, locale: AppLocale): string {
  return TIMELINE_LABELS[locale][value] ?? value;
}

export interface LocalizedStageInfo {
  label: string;
  shortLabel: string;
  description: string;
  nextActionLabel: string | null;
  partnerNextActionLabel: string | null;
}

const STAGE_TEXT: Record<AppLocale, Record<ContractStage, LocalizedStageInfo>> = {
  id: {
    draft: {
      label: 'Draf Kontrak',
      shortLabel: 'Draf',
      description: 'Alokasi stok sudah dikunci. Menunggu setoran dana Escrow simulasi.',
      nextActionLabel: 'Setor Escrow (Simulasi)',
      partnerNextActionLabel: 'Simulasi Escrow Masuk',
    },
    escrow: {
      label: 'Escrow Terlindungi',
      shortLabel: 'Escrow',
      description: 'Dana telah diamankan. Pemasok menyiapkan komoditas untuk uji mutu.',
      nextActionLabel: 'Lanjutkan ke Inspeksi QC',
      partnerNextActionLabel: 'Konfirmasi Siap Inspeksi',
    },
    inspection: {
      label: 'Inspeksi & QC',
      shortLabel: 'Inspeksi',
      description: 'Pemeriksaan kadar air, grade mutu, dan penerbitan COA batch.',
      nextActionLabel: 'Setujui QC & Muat Kapal',
      partnerNextActionLabel: 'Konfirmasi Pengapalan & B/L',
    },
    shipping: {
      label: 'Dalam Pengapalan',
      shortLabel: 'Kirim',
      description: 'PEB, COO/SKA, dan Bill of Lading aktif dalam perjalanan ekspor.',
      nextActionLabel: 'Konfirmasi Barang Diterima',
      partnerNextActionLabel: 'Selesaikan Pengiriman',
    },
    completed: {
      label: 'Selesai',
      shortLabel: 'Selesai',
      description: 'Pengiriman tuntas dan dana Escrow diteruskan ke pemasok.',
      nextActionLabel: null,
      partnerNextActionLabel: null,
    },
  },
  en: {
    draft: {
      label: 'Contract Draft',
      shortLabel: 'Draft',
      description: 'Stock allocation is locked. Awaiting simulated Escrow deposit.',
      nextActionLabel: 'Deposit Escrow (Simulated)',
      partnerNextActionLabel: 'Simulate Escrow Funded',
    },
    escrow: {
      label: 'Escrow Protected',
      shortLabel: 'Escrow',
      description: 'Funds are secured. Suppliers are preparing goods for quality inspection.',
      nextActionLabel: 'Proceed to QC Inspection',
      partnerNextActionLabel: 'Confirm Ready for QC',
    },
    inspection: {
      label: 'Inspection & QC',
      shortLabel: 'QC Check',
      description: 'Moisture check, export grading, and batch COA issuance in progress.',
      nextActionLabel: 'Approve QC & Ship Goods',
      partnerNextActionLabel: 'Confirm Shipment & B/L',
    },
    shipping: {
      label: 'In Transit',
      shortLabel: 'Shipping',
      description: 'PEB, COO/SKA, and Bill of Lading are active during ocean transit.',
      nextActionLabel: 'Confirm Goods Received',
      partnerNextActionLabel: 'Mark Delivery Completed',
    },
    completed: {
      label: 'Completed',
      shortLabel: 'Done',
      description: 'Delivery completed and Escrow funds released to verified suppliers.',
      nextActionLabel: null,
      partnerNextActionLabel: null,
    },
  },
  zh: {
    draft: {
      label: '合同草案',
      shortLabel: '草案',
      description: '库存配额已锁定，等待模拟托管资金入金。',
      nextActionLabel: '存入托管资金 (模拟)',
      partnerNextActionLabel: '模拟托管已入金',
    },
    escrow: {
      label: '托管保护中',
      shortLabel: '托管',
      description: '资金已安全托管，供应商正在准备货品质检。',
      nextActionLabel: '进入质检环节 (QC)',
      partnerNextActionLabel: '确认可进行质检',
    },
    inspection: {
      label: '检验与质检',
      shortLabel: '质检',
      description: '正在进行水分测试、出口分级及批次 COA 签发。',
      nextActionLabel: '通过质检并安排装运',
      partnerNextActionLabel: '确认装运与提单 (B/L)',
    },
    shipping: {
      label: '海运途中',
      shortLabel: '运输中',
      description: 'PEB、原产地证及提单已生效，货物正在运往目的港。',
      nextActionLabel: '确认收货完成',
      partnerNextActionLabel: '标记交付完成',
    },
    completed: {
      label: '已完成',
      shortLabel: '完成',
      description: '交付已完成，托管资金已结算至认证供应商。',
      nextActionLabel: null,
      partnerNextActionLabel: null,
    },
  },
};

export function getLocalizedStage(stage: ContractStage, locale: AppLocale): LocalizedStageInfo {
  return STAGE_TEXT[locale][stage];
}

export function translateDocStatus(status: string, locale: AppLocale): string {
  if (status === 'Tersedia') {
    return locale === 'en' ? 'Available' : locale === 'zh' ? '可下载' : 'Tersedia';
  }
  if (status === 'Dalam Proses') {
    return locale === 'en' ? 'In Progress' : locale === 'zh' ? '办理中' : 'Dalam Proses';
  }
  if (status === 'Menunggu Tahap') {
    return locale === 'en' ? 'Pending Stage' : locale === 'zh' ? '等待阶段' : 'Menunggu Tahap';
  }
  return status;
}

export function translateKybDocStatus(
  status: 'verified' | 'pending' | 'needs_update',
  locale: AppLocale,
): string {
  if (status === 'verified') {
    return locale === 'en' ? 'Verified' : locale === 'zh' ? '已认证' : 'Terverifikasi';
  }
  if (status === 'pending') {
    return locale === 'en' ? 'Pending Audit' : locale === 'zh' ? '待审核' : 'Menunggu Audit';
  }
  return locale === 'en' ? 'Needs Update' : locale === 'zh' ? '待更新' : 'Perlu Diperbarui';
}
