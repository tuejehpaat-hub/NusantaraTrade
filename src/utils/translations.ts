import type { AppLocale } from './i18n';

export interface KybStepText {
  weightLabel: string;
  cardTitle: string;
  cardDescription: string;
  badge: string;
  title: string;
  description: string;
  metrics: [string, string, string];
  scoreLabel: string;
}

export interface TranslationTree {
  docTitle: string;
  nav: {
    ariaLabel: string;
    mobileAriaLabel: string;
    home: string;
    products: string;
    kyb: string;
    rfq: string;
    buyerLogin: string;
    partnerLogin: string;
    buyerConsole: string;
    partnerConsole: string;
    logout: string;
    openMenu: string;
    closeMenu: string;
    languageLabel: string;
  };
  hero: {
    searchModeAria: string;
    tabProducts: string;
    tabSuppliers: string;
    searchPlaceholderProducts: string;
    searchPlaceholderSuppliers: string;
    searchAriaProducts: string;
    searchAriaSuppliers: string;
    searchBtn: string;
    popularSearches: string;
    categoriesTitle: string;
    categoriesAria: string;
    escrowTitle: string;
    escrowDesc: string;
    eyebrow: string;
    titlePrefix: string;
    titleHighlight: string;
    titleSuffix: string;
    subtitle: string;
    subtitleSplit: string;
    subtitleEscrow: string;
    ctaCatalog: string;
    ctaRfq: string;
    metrics: {
      suppliersLabel: string;
      suppliersNote: string;
      stockLabel: string;
      stockSynced: string;
      stockLocked: (n: number) => string;
      complianceLabel: string;
      complianceNote: string;
      escrowLabel: string;
      escrowNote: string;
    };
    tonUnit: string;
  };
  catalog: {
    eyebrow: string;
    title: string;
    showingCount: (shown: number, total: number) => string;
    sortLabel: string;
    sortRecommended: string;
    sortPriceAsc: string;
    sortPriceDesc: string;
    sortStockDesc: string;
    sortScoreDesc: string;
    categoryFilterAria: string;
    filterPrefix: (mode: 'products' | 'suppliers') => string;
    resetFilter: string;
    emptyTitle: string;
    emptyDesc: string;
    viewDetailAria: (name: string) => string;
    perTonFob: string;
    stockLabel: string;
    activeWarehouses: (n: number) => string;
    moistureLabel: string;
    detailCoaBtn: string;
    requestRfqBtn: string;
    outOfStockBtn: string;
  };
  detailModal: {
    closeAria: string;
    hsCode: string;
    coaValid: string;
    certifications: string;
    scoreLabel: string;
    gradeLabel: string;
    moistureLabel: string;
    packagingLabel: string;
    leadTimeLabel: string;
    loadingPortLabel: string;
    warehousesHeading: string;
    colSupplier: string;
    colRegion: string;
    colStock: string;
    colFob: string;
    matchRfqBtn: string;
    outOfStockBtn: string;
    closeBtn: string;
  };
  kyb: {
    eyebrow: string;
    title: string;
    subtitle: string;
    groupAria: string;
    exampleScoreTitle: string;
    tierBadge: string;
    steps: [KybStepText, KybStepText, KybStepText];
  };
  rfq: {
    eyebrow: string;
    title: string;
    subtitlePre: string;
    subtitlePost: string;
    commodityLabel: string;
    stockInline: (ton: number, moq: number) => string;
    volumeLabel: string;
    volumePlaceholder: string;
    timelineLabel: string;
    priorityLabel: string;
    priorityAria: string;
    priorityScore: string;
    priorityPrice: string;
    portLabel: string;
    portPlaceholder: string;
    authNotice: string;
    submitBtn: string;
    submitAuthBtn: string;
    readyTitle: string;
    readyDescPre: string;
    readyDescHighlight: string;
    readyDescPost: string;
    resultHeading: (name: string) => string;
    resultMeta: (vol: number, timeline: string, port: string) => string;
    statusEmpty: string;
    statusSplit: string;
    statusSingle: string;
    scoreLabel: string;
    avgFobLabel: string;
    estValueLabel: string;
    shortagePre: (ton: number) => string;
    shortagePost: string;
    fulfilledPre: (ton: number) => string;
    fulfilledPost: string;
    lockBtn: string;
    lockedHeading: (count: number) => string;
    lockedDesc: string;
    resetBtn: string;
    colCode: string;
    colCommodity: string;
    colScheme: string;
    colDest: string;
    colVolume: string;
    colFob: string;
    splitLabel: (n: number) => string;
    singleLabel: string;
  };
  footer: {
    description: string;
    navTitle: string;
    navHome: string;
    navCatalog: string;
    navKyb: string;
    navRfq: string;
    complianceTitle: string;
    complianceDesc: string;
    complianceBadge: string;
    copyright: string;
    tagline: string;
  };
  login: {
    closeAria: string;
    buyerLoginTitle: string;
    buyerSignupTitle: string;
    partnerLoginTitle: string;
    partnerSignupTitle: string;
    buyerSubtitle: string;
    partnerSubtitle: string;
    tabAria: string;
    tabLogin: string;
    tabSignup: string;
    roleLabel: string;
    companyLabel: string;
    companyPlaceholderBuyer: string;
    companyPlaceholderPartner: string;
    emailLabelBuyer: string;
    emailLabelPartner: string;
    emailPlaceholderBuyer: string;
    emailPlaceholderPartner: string;
    passwordLabel: string;
    passwordPlaceholderSignup: string;
    submitBuyerLogin: string;
    submitBuyerLoginRfq: string;
    submitBuyerSignup: string;
    submitBuyerSignupRfq: string;
    submitPartnerLogin: string;
    submitPartnerSignup: string;
    demoBuyerBtn: string;
    demoPartnerBtn: string;
    googleBtn: string;
    googleLoading: string;
    orDivider: string;
    googleFailed: string;
    googleUnauthorizedDomain: (domain: string) => string;
    googlePopupBlocked: string;
    googlePopupClosed: string;
    googleProviderDisabled: string;
    switchToPartnerPrompt: string;
    switchToPartnerBtn: string;
    switchToBuyerPrompt: string;
    switchToBuyerBtn: string;
    rfqBannerDefault: string;
    rfqBannerAutoMatch: (name: string) => string;
    rfqBannerWithCommodity: (name: string) => string;
    errInvalidEmail: string;
    errShortPassword: string;
    errShortCompany: string;
    errEmailExists: string;
    errWrongPassword: string;
  };
  toasts: {
    commoditySelectedRfq: string;
    invalidCommodity: string;
    requestFailed: string;
    matchingDone: string;
    draftCreated: (code: string) => string;
    contractStageUpdated: (code: string, stage: string) => string;
    sampleLoadedPartner: string;
    sampleLoadedBuyer: string;
    favoriteRemoved: string;
    favoriteAdded: string;
    slotUpdated: (id: string) => string;
    slotAdded: (id: string) => string;
    kybUploaded: string;
    kybVerified: string;
    profileSaved: string;
    simulationsReset: string;
    loggedInRfqReady: string;
    loggedInRfqContinue: string;
    welcomeBuyer: string;
    welcomePartner: string;
    buyerCreated: (company: string) => string;
    partnerCreated: (company: string) => string;
    loggedOut: string;
  };
  buyer: {
    consoleName: string;
    menuAria: string;
    closeDrawerAria: string;
    openDrawerAria: string;
    backToStorefront: string;
    publicCatalogBtn: string;
    newRfqShortBtn: string;
    logoutAria: string;
    tabs: {
      overview: string;
      catalog: string;
      rfq: string;
      contracts: string;
      documents: string;
      favorites: string;
    };
    overview: {
      eyebrow: string;
      greeting: (name: string) => string;
      subtitle: string;
      viewCatalogBtn: string;
      newRfqBtn: string;
      activeContracts: string;
      awaitingEscrow: (n: number) => string;
      escrowProtected: string;
      escrowStagesNote: string;
      totalVolume: string;
      totalTransactions: (n: number) => string;
      favoriteCount: string;
      openSavedBtn: string;
      pipelineTitle: string;
      pipelineSubtitle: string;
      manageAllBtn: string;
      recentTitle: string;
      recentCount: (shown: number, total: number) => string;
      emptyTitle: string;
      emptyDesc: string;
      createFirstRfqBtn: string;
      loadSamplesBtn: string;
      colContract: string;
      colCommodity: string;
      colStage: string;
      colVolume: string;
      colFob: string;
      sampleTag: string;
      pctDone: (pct: number) => string;
      focusTitle: string;
      focusSubtitle: string;
      pendingDrafts: (n: number) => string;
      noPendingDrafts: string;
      pendingDraftsDesc: string;
      docVaultTitle: string;
      docVaultDesc: string;
      checkDocsBtn: string;
      tierAGuarantee: string;
      tierADesc: string;
      completedCount: (n: number) => string;
      completedDesc: string;
      quickOrderTitle: string;
      quickOrderSubtitle: string;
      allCommoditiesBtn: (n: number) => string;
      stockLabel: string;
      requestRfqBtn: string;
    };
    catalog: {
      title: string;
      subtitle: string;
      searchPlaceholder: string;
      searchAria: string;
      sortAria: string;
      sortRecommended: string;
      sortPriceAsc: string;
      sortPriceDesc: string;
      sortStockDesc: string;
      sortScoreDesc: string;
      categoryFilterAria: string;
      emptyTitle: string;
      emptyDesc: string;
      resetBtn: string;
      favoriteAddAria: (name: string) => string;
      favoriteRemoveAria: (name: string) => string;
      perTonFob: string;
      stockLabel: string;
      detailBtn: string;
      requestRfqBtn: string;
      outOfStockBtn: string;
    };
    rfq: {
      title: string;
      subtitle: string;
      commodityLabel: string;
      stockInline: (ton: number, moq: number) => string;
      volumeLabel: string;
      timelineLabel: string;
      priorityLabel: string;
      priorityScore: string;
      priorityPrice: string;
      portLabel: string;
      portPlaceholder: string;
      submitBtn: string;
      readyTitle: string;
      readyDesc: string;
      resultHeading: (name: string) => string;
      resultMeta: (vol: number, timeline: string, port: string) => string;
      statusEmpty: string;
      statusSplit: string;
      statusSingle: string;
      scoreLabel: string;
      avgFobLabel: string;
      estValueLabel: string;
      shortageText: (ton: number) => string;
      fulfilledText: (ton: number) => string;
      lockBtn: string;
      cancelNote: string;
    };
    contracts: {
      title: string;
      subtitle: string;
      loadSamplesBtn: string;
      resetBtn: string;
      newRfqBtn: string;
      emptyTitle: string;
      emptyDesc: string;
      listHeading: (n: number) => string;
      sampleTag: string;
      splitShort: (n: number) => string;
      singleShort: string;
      stageLabel: string;
      progressLabel: string;
      estValueLabel: string;
      totalVolumeLabel: string;
      avgFobLabel: string;
      timelineLabel: string;
      portLabel: string;
      allocationHeading: (n: number) => string;
      colSupplier: string;
      colRegion: string;
      colScore: string;
      colVolume: string;
      colSubtotal: string;
      openDocsBtn: string;
      completedNote: string;
    };
    documents: {
      title: string;
      subtitle: string;
      contractLabel: string;
      allHint: string;
      emptyTitle: string;
      emptyDesc: string;
      createRfqBtn: string;
      loadSamplesBtn: string;
      readySummary: (ready: number, total: number) => string;
      colDoc: string;
      colNumber: string;
      colStage: string;
      colStatus: string;
      colAction: string;
      downloadBtn: string;
      downloadedMsg: (name: string) => string;
      docPrefix: {
        proforma: { name: string; desc: string };
        escrow: { name: string; desc: string };
        coa: { name: string; desc: string };
        peb: { name: string; desc: string };
        bl: { name: string; desc: string };
      };
    };
    favorites: {
      title: string;
      subtitle: string;
      emptyTitle: string;
      emptyDesc: string;
      browseBtn: string;
      removeBtn: string;
      stockLabel: string;
      perTonFob: string;
      requestRfqBtn: string;
    };
  };
  partner: {
    consoleName: string;
    menuAria: string;
    closeDrawerAria: string;
    openDrawerAria: string;
    backToStorefront: string;
    publicCatalogBtn: string;
    addStockShortBtn: string;
    logoutAria: string;
    tabs: {
      overview: string;
      inventory: string;
      orders: string;
      kyb: string;
      profile: string;
    };
    overview: {
      eyebrow: (role: string) => string;
      title: (name: string) => string;
      subtitleAuditor: string;
      subtitleSupplier: string;
      manageStockBtn: string;
      viewOrdersBtn: string;
      verifyKybBtn: string;
      totalStockLabel: string;
      warehouseSlotsNote: (n: number) => string;
      activeOrdersLabel: string;
      incomingOrdersNote: (n: number) => string;
      grossValueLabel: string;
      splitOrdersNote: string;
      trustScoreLabel: string;
      kybVerifiedNote: (verified: number, total: number) => string;
      pipelineTitle: string;
      pipelineSubtitle: string;
      allOrdersBtn: string;
      recentTitle: string;
      emptyTitle: string;
      emptyDesc: string;
      loadSamplesBtn: string;
      colContract: string;
      colCommodity: string;
      colStage: string;
      colVolume: string;
      colValue: string;
      sampleTag: string;
      readinessTitle: string;
      readinessSubtitle: string;
      stockHealthy: (n: number) => string;
      stockLowWarning: (n: number) => string;
      stockLowDesc: string;
      checkStockBtn: string;
      kybChecklistTitle: string;
      kybAllVerified: string;
      kybPendingNote: (n: number) => string;
      openKybBtn: string;
      escrowTitle: string;
      escrowDesc: string;
    };
    inventory: {
      title: string;
      subtitle: string;
      addBatchBtn: string;
      searchPlaceholder: string;
      categoryFilterAria: string;
      auditorNotice: string;
      warehouseCount: (n: number) => string;
      totalStock: (ton: number) => string;
      lowestFob: (price: string) => string;
      colSupplier: string;
      colRegion: string;
      colScore: string;
      colStock: string;
      colFob: string;
      colStatus: string;
      colAction: string;
      statusLow: string;
      statusReady: string;
      statusEmpty: string;
      editBtn: string;
      saveBtn: string;
      cancelBtn: string;
      stockUnit: string;
      addModalTitle: string;
      addModalSubtitle: string;
      commodityLabel: string;
      regionLabel: string;
      regionPlaceholder: string;
      capacityLabel: string;
      priceLabel: string;
      addSubmitBtn: string;
    };
    orders: {
      title: string;
      subtitle: string;
      loadSamplesBtn: string;
      emptyTitle: string;
      emptyDesc: string;
      listHeading: (n: number) => string;
      sampleTag: string;
      splitTag: (n: number) => string;
      singleTag: string;
      stageLabel: string;
      volumeLabel: string;
      valueLabel: string;
      avgFobLabel: string;
      timelineLabel: string;
      portLabel: string;
      supplierSplitHeading: (n: number) => string;
      colSupplier: string;
      colRegion: string;
      colScore: string;
      colVolume: string;
      colSubtotal: string;
      completedNote: string;
      escrowReleased: string;
    };
    kyb: {
      title: string;
      subtitleAuditor: string;
      subtitleSupplier: string;
      trustScoreLabel: string;
      tierLabel: string;
      verifiedCountLabel: string;
      docsSummary: (verified: number, total: number) => string;
      updatedLabel: string;
      expiryLabel: string;
      uploadBtn: string;
      approveBtn: string;
      verifiedBadge: string;
      auditorNotice: string;
    };
    profile: {
      title: string;
      subtitle: string;
      companySectionTitle: string;
      companyNameLabel: string;
      nibLabel: string;
      npwpLabel: string;
      portLabel: string;
      picEmailLabel: string;
      escrowSectionTitle: string;
      escrowNote: string;
      bankNameLabel: string;
      accountNumberLabel: string;
      accountHolderLabel: string;
      saveBtn: string;
      savedNotice: string;
    };
  };
}

const id: TranslationTree = {
  docTitle: 'NusantaraTrade B2B — Platform Aggregator Ekspor Terverifikasi Nasional',
  nav: {
    ariaLabel: 'Navigasi utama',
    mobileAriaLabel: 'Navigasi seluler',
    home: 'Beranda',
    products: 'Produk',
    kyb: 'Pemasok KYB',
    rfq: 'RFQ Otomatis',
    buyerLogin: 'Masuk Buyer',
    partnerLogin: 'Masuk Mitra',
    buyerConsole: 'Buyer Console',
    partnerConsole: 'Console Mitra',
    logout: 'Keluar',
    openMenu: 'Buka menu navigasi',
    closeMenu: 'Tutup menu navigasi',
    languageLabel: 'Pilih bahasa',
  },
  hero: {
    searchModeAria: 'Mode pencarian marketplace',
    tabProducts: 'Produk Komoditas',
    tabSuppliers: 'Pemasok Terverifikasi',
    searchPlaceholderProducts: 'Cari komoditas, sertifikasi, atau HS code...',
    searchPlaceholderSuppliers: 'Cari wilayah, pelabuhan muat, atau ID pemasok...',
    searchAriaProducts: 'Cari komoditas, sertifikasi, atau HS code',
    searchAriaSuppliers: 'Cari sentra wilayah, pelabuhan muat, atau kode pemasok',
    searchBtn: 'Cari',
    popularSearches: 'Pencarian populer:',
    categoriesTitle: 'Kategori Ekspor',
    categoriesAria: 'Kategori komoditas',
    escrowTitle: 'Perlindungan Escrow Aktif',
    escrowDesc: 'Dana dikunci hingga inspeksi mutu, PEB, dan Bill of Lading terverifikasi.',
    eyebrow: 'Agregator Ekspor B2B Nasional Terverifikasi',
    titlePrefix: 'Sumber Komoditas Unggulan ',
    titleHighlight: 'Indonesia',
    titleSuffix: ' Langsung dari Gudang Terverifikasi',
    subtitle:
      'Bandingkan harga FOB, cek ketersediaan stok real-time lintas sentra produksi, dan gabungkan pasokan otomatis lewat skema',
    subtitleSplit: 'split-order',
    subtitleEscrow: 'dengan jaminan pembayaran escrow.',
    ctaCatalog: 'Jelajahi Katalog Produk',
    ctaRfq: 'Ajukan RFQ Otomatis',
    metrics: {
      suppliersLabel: 'Pemasok Terverifikasi',
      suppliersNote: '100% lulus audit KYB',
      stockLabel: 'Stok Katalog Aktif',
      stockSynced: 'Tersinkronisasi hari ini',
      stockLocked: (n) => `${n} kontrak dikunci`,
      complianceLabel: 'Rata-rata Kepatuhan',
      complianceNote: 'Standar prioritas Tier A',
      escrowLabel: 'Nilai Escrow Aman',
      escrowNote: '0% sengketa gagal bayar',
    },
    tonUnit: 'Ton',
  },
  catalog: {
    eyebrow: 'Katalog Agregat Nasional',
    title: 'Komoditas Ekspor Terverifikasi',
    showingCount: (shown, total) =>
      `Menampilkan ${shown} dari ${total} komoditas dengan stok gudang tersinkronisasi real-time.`,
    sortLabel: 'Urutkan',
    sortRecommended: 'Rekomendasi',
    sortPriceAsc: 'Harga FOB Terendah',
    sortPriceDesc: 'Harga FOB Tertinggi',
    sortStockDesc: 'Stok Terbanyak',
    sortScoreDesc: 'Trust Score Tertinggi',
    categoryFilterAria: 'Filter kategori komoditas',
    filterPrefix: (mode) => (mode === 'suppliers' ? 'Filter pemasok:' : 'Filter produk:'),
    resetFilter: 'Reset Filter',
    emptyTitle: 'Komoditas tidak ditemukan',
    emptyDesc: 'Coba ubah kata kunci pencarian, mode pencarian, atau kategori yang dipilih.',
    viewDetailAria: (name) => `Lihat detail ${name}`,
    perTonFob: '/ Ton FOB',
    stockLabel: 'Stok',
    activeWarehouses: (n) => `${n} gudang aktif`,
    moistureLabel: 'Air',
    detailCoaBtn: 'Detail & COA',
    requestRfqBtn: 'Minta RFQ',
    outOfStockBtn: 'Stok Habis',
  },
  detailModal: {
    closeAria: 'Tutup detail komoditas',
    hsCode: 'HS Code',
    coaValid: 'Masa Berlaku COA',
    certifications: 'Sertifikasi Terverifikasi',
    scoreLabel: 'Skor',
    gradeLabel: 'Grade / Mutu',
    moistureLabel: 'Kadar Air',
    packagingLabel: 'Kemasan Ekspor',
    leadTimeLabel: 'Estimasi Lead Time',
    loadingPortLabel: 'Pelabuhan Muat Utama',
    warehousesHeading: 'Distribusi Gudang Pemasok Terverifikasi',
    colSupplier: 'Kode Pemasok',
    colRegion: 'Wilayah',
    colStock: 'Stok',
    colFob: 'FOB/Ton',
    matchRfqBtn: 'Cocokkan Volume di RFQ',
    outOfStockBtn: 'Stok Terkunci Habis',
    closeBtn: 'Tutup',
  },
  kyb: {
    eyebrow: 'Modul Kepatuhan & Audit',
    title: 'Verifikasi Pemasok (KYB) & Trust Score Dinamis',
    subtitle:
      'Setiap pemasok yang tergabung wajib melalui tiga tahap verifikasi ketat. Pilih salah satu tahapan di bawah untuk melihat rincian pembobotan skor kepercayaan.',
    groupAria: 'Tahapan verifikasi KYB',
    exampleScoreTitle: 'Contoh Skor Pemasok Terpilih',
    tierBadge: 'Tier A — Prioritas Ekspor Nasional',
    steps: [
      {
        weightLabel: 'Langkah 1 • 30%',
        cardTitle: 'Digitalisasi Dokumen',
        cardDescription:
          'Validasi otomatis OCR terhadap NIB, NPWP, izin ekspor, serta sertifikat uji laboratorium (COA) aktif.',
        badge: 'Tahap 1 Aktif · Bobot 30%',
        title: 'Rincian Validasi Dokumen & Legalitas',
        description:
          'Sistem memverifikasi keabsahan identitas hukum perusahaan secara real-time dengan pangkalan data regulasi terkait untuk memastikan kepatuhan pajak dan izin ekspor sebelum komoditas dapat ditayangkan.',
        metrics: [
          'Validasi OCR NIB & NPWP Aktif',
          'Sertifikat Ekspor & COA Laboratorium',
          'Riwayat Kepatuhan Pajak',
        ],
        scoreLabel: 'Legalitas',
      },
      {
        weightLabel: 'Langkah 2 • 35%',
        cardTitle: 'Audit Fisik & Kapasitas',
        cardDescription:
          'Inspeksi lokasi gudang, kalibrasi sensor timbangan/stok IoT, dan verifikasi kapasitas produksi bulanan.',
        badge: 'Tahap 2 Aktif · Bobot 35%',
        title: 'Rincian Audit Fisik & Sensor Gudang',
        description:
          'Tim auditor independen memverifikasi kapasitas produksi nyata serta memasang/mengkalibrasi integrasi pencatatan stok agar pemasok tidak dapat memanipulasi angka ketersediaan di platform.',
        metrics: [
          'Akurasi Sensor Stok Gudang (IoT)',
          'Standar Higienitas & Penyimpanan',
          'Verifikasi Kapasitas Bulanan',
        ],
        scoreLabel: 'Audit Fisik',
      },
      {
        weightLabel: 'Langkah 3 • 35%',
        cardTitle: 'Skor Kepercayaan Dinamis',
        cardDescription:
          'Pembaruan otomatis berdasarkan kecepatan respons, ketepatan waktu kirim, dan ulasan transaksi pembeli global.',
        badge: 'Tahap 3 Aktif · Bobot 35%',
        title: 'Rincian Performa & Skor Kepercayaan Dinamis',
        description:
          'Skor kepercayaan diperbarui otomatis setiap transaksi selesai. Pemasok dengan respons cepat dan pengiriman tepat waktu otomatis mendapat prioritas pada mesin pencocokan RFQ.',
        metrics: [
          'Ketepatan Waktu Pengiriman (On-Time)',
          'Kecepatan Respons RFQ (< 4 Jam)',
          'Kepuasan Kualitas Pembeli Global',
        ],
        scoreLabel: 'Performa',
      },
    ],
  },
  rfq: {
    eyebrow: 'Auto-Matching Engine',
    title: 'Ajukan RFQ & Pencocokan Otomatis',
    subtitlePre:
      'Masukkan kebutuhan komoditas dan volume Anda. Mesin akan mencocokkan stok terverifikasi terbaik, serta mengaktifkan skema',
    subtitlePost: 'jika volume melebihi kapasitas satu pemasok.',
    commodityLabel: 'Pilih Komoditas',
    stockInline: (ton, moq) => `Stok: ${ton} Ton · MOQ ${moq}T`,
    volumeLabel: 'Volume (Ton)',
    volumePlaceholder: 'Contoh: 45',
    timelineLabel: 'Target Kirim',
    priorityLabel: 'Prioritas Pencocokan',
    priorityAria: 'Prioritas pencocokan pemasok',
    priorityScore: 'Skor Tertinggi',
    priorityPrice: 'Harga Termurah',
    portLabel: 'Pelabuhan Tujuan (Opsional)',
    portPlaceholder: 'Contoh: Rotterdam, Jebel Ali, Shanghai',
    authNotice: 'Masuk atau daftar akun Pembeli untuk mengajukan & mengunci RFQ.',
    submitBtn: 'Cari Kecocokan Otomatis',
    submitAuthBtn: 'Masuk / Daftar & Ajukan RFQ',
    readyTitle: 'Siap Melakukan Pencocokan',
    readyDescPre: 'Atur komoditas dan volume di sebelah kiri (coba masukkan ',
    readyDescHighlight: '45 Ton',
    readyDescPost: ' pada Pala Biji Kering untuk melihat skema split-order otomatis).',
    resultHeading: (name) => `Hasil Pencocokan: ${name}`,
    resultMeta: (vol, timeline, port) => `Permintaan ${vol} Ton · Target ${timeline} · Tujuan ${port}`,
    statusEmpty: 'Stok Kosong',
    statusSplit: 'Split-Order Aktif',
    statusSingle: 'Pemasok Tunggal Cocok',
    scoreLabel: 'Skor',
    avgFobLabel: 'Rata-rata FOB Gabungan',
    estValueLabel: 'Estimasi Nilai Kontrak',
    shortagePre: (ton) => `Kekurangan ${ton} Ton dari stok gudang saat ini.`,
    shortagePost:
      ' Alokasi yang tersedia tetap dapat dikunci sementara sisanya dibuka untuk pra-pesan (pre-order) pemasok Tier A.',
    fulfilledPre: (ton) => `100% volume (${ton} Ton) terpenuhi dari stok gudang terverifikasi.`,
    fulfilledPost: ' Siap dikunci dengan skema Escrow.',
    lockBtn: 'Kunci Alokasi & Buat Kontrak Digital',
    lockedHeading: (count) => `Draf Kontrak Digital Terkunci (${count})`,
    lockedDesc: 'Stok katalog telah dikurangi sesuai alokasi tersimpan di perangkat ini.',
    resetBtn: 'Reset Stok Simulasi',
    colCode: 'No. Draf',
    colCommodity: 'Komoditas',
    colScheme: 'Skema',
    colDest: 'Tujuan & Target',
    colVolume: 'Volume',
    colFob: 'Estimasi FOB',
    splitLabel: (n) => `Split-Order (${n} pemasok)`,
    singleLabel: 'Pemasok Tunggal',
  },
  footer: {
    description:
      'Platform aggregator ekspor B2B nasional yang mendukung transparansi rantai pasok, kepatuhan perpajakan, dan standarisasi mutu komoditas Indonesia di pasar internasional.',
    navTitle: 'Navigasi Platform',
    navHome: 'Beranda',
    navCatalog: 'Katalog & Stok Real-Time',
    navKyb: 'Verifikasi & Trust Score',
    navRfq: 'Mesin Pencocokan RFQ',
    complianceTitle: 'Kepatuhan & Regulasi',
    complianceDesc:
      'Seluruh transaksi dirancang untuk terhubung dengan pencatatan faktur ekspor digital, validasi Bea Cukai, serta perlindungan pembayaran escrow teraudit.',
    complianceBadge: 'Standar Ekspor Nasional Terverifikasi',
    copyright: '© 2026 NusantaraTrade B2B Indonesia. Hak cipta dilindungi.',
    tagline: 'Membangun Ekosistem Ekspor Transparan',
  },
  login: {
    closeAria: 'Tutup modal autentikasi',
    buyerLoginTitle: 'Masuk Buyer Console',
    buyerSignupTitle: 'Daftar Akun Buyer',
    partnerLoginTitle: 'Portal Mitra & Auditor',
    partnerSignupTitle: 'Daftar Portal Mitra',
    buyerSubtitle: 'Kelola permintaan RFQ, kontrak escrow, dan dokumen ekspor Anda.',
    partnerSubtitle: 'Akses operasional pemasok nasional atau verifikasi audit KYB.',
    tabAria: 'Pilih masuk atau daftar akun',
    tabLogin: 'Masuk',
    tabSignup: 'Daftar Akun',
    roleLabel: 'Peran Akun',
    companyLabel: 'Nama Perusahaan',
    companyPlaceholderBuyer: 'PT Global Spice Trading',
    companyPlaceholderPartner: 'CV Rempah Nusantara',
    emailLabelBuyer: 'Email Perusahaan Pembeli',
    emailLabelPartner: 'Email Korporat Mitra',
    emailPlaceholderBuyer: 'buyer@perusahaan.com',
    emailPlaceholderPartner: 'nama@perusahaan.co.id',
    passwordLabel: 'Kata Sandi',
    passwordPlaceholderSignup: 'Minimal 6 karakter',
    submitBuyerLogin: 'Masuk ke Buyer Console',
    submitBuyerLoginRfq: 'Masuk & Lanjutkan RFQ',
    submitBuyerSignup: 'Daftar Akun Buyer',
    submitBuyerSignupRfq: 'Daftar & Lanjutkan RFQ',
    submitPartnerLogin: 'Masuk ke Portal Mitra',
    submitPartnerSignup: 'Daftar Akun Mitra',
    demoBuyerBtn: 'Isi Cepat Akun Demo Pembeli',
    demoPartnerBtn: 'Isi Cepat Akun Demo Pemasok',
    googleBtn: 'Lanjutkan dengan Google',
    googleLoading: 'Menghubungkan ke Google...',
    orDivider: 'atau masuk mode demo lokal',
    googleFailed: 'Gagal masuk dengan Google. Silakan coba kembali.',
    googleUnauthorizedDomain: (domain) =>
      `Domain "${domain}" belum diizinkan di Firebase Authentication. Tambahkan domain ini di Firebase Console → Authentication → Settings → Authorized domains.`,
    googlePopupBlocked:
      'Jendela login Google diblokir browser. Izinkan pop-up untuk situs ini lalu coba lagi.',
    googlePopupClosed: 'Jendela login Google ditutup sebelum proses selesai.',
    googleProviderDisabled:
      'Penyedia Google Sign-In belum aktif di Firebase Console. Aktifkan di Authentication → Sign-in method.',
    switchToPartnerPrompt: 'Anda pemasok atau auditor?',
    switchToPartnerBtn: 'Masuk sebagai Mitra',
    switchToBuyerPrompt: 'Ingin membeli komoditas?',
    switchToBuyerBtn: 'Masuk sebagai Buyer',
    rfqBannerDefault:
      'Masuk atau daftar akun Pembeli terlebih dahulu untuk membuat dan mengajukan permintaan RFQ.',
    rfqBannerAutoMatch: (name) =>
      `Masuk atau daftar akun Pembeli untuk menjalankan pencocokan RFQ otomatis (${name}).`,
    rfqBannerWithCommodity: (name) =>
      `Masuk atau daftar akun Pembeli terlebih dahulu untuk mengajukan RFQ ${name}.`,
    errInvalidEmail: 'Masukkan alamat email perusahaan yang valid.',
    errShortPassword: 'Kata sandi minimal 6 karakter.',
    errShortCompany: 'Nama perusahaan minimal 3 karakter.',
    errEmailExists: 'Email ini sudah terdaftar. Silakan gunakan tab Masuk.',
    errWrongPassword: 'Kata sandi tidak sesuai dengan akun yang terdaftar.',
  },
  toasts: {
    commoditySelectedRfq: 'Komoditas dipilih di formulir RFQ.',
    invalidCommodity: 'Pilih komoditas yang valid.',
    requestFailed: 'Permintaan tidak dapat diproses.',
    matchingDone: 'Pencocokan otomatis selesai.',
    draftCreated: (code) => `Draf kontrak ${code} dibuat & stok dikunci.`,
    contractStageUpdated: (code, stage) => `${code} diperbarui ke tahap ${stage}.`,
    sampleLoadedPartner: '2 contoh pesanan dimuat ke Console Mitra.',
    sampleLoadedBuyer: '2 contoh kontrak dimuat ke Buyer Console.',
    favoriteRemoved: 'Dihapus dari daftar favorit.',
    favoriteAdded: 'Disimpan ke daftar favorit.',
    slotUpdated: (id) => `Stok & harga gudang #${id} diperbarui.`,
    slotAdded: (id) => `Gudang baru #${id} ditambahkan ke katalog.`,
    kybUploaded: 'Dokumen diperbarui (simulasi) & dikirim ke antrean audit.',
    kybVerified: 'Dokumen KYB disetujui.',
    profileSaved: 'Profil perusahaan & rekening escrow disimpan.',
    simulationsReset: 'Stok simulasi berhasil dikembalikan ke awal.',
    loggedInRfqReady: 'Berhasil masuk. Hasil pencocokan RFQ Anda sudah siap.',
    loggedInRfqContinue: 'Berhasil masuk. Silakan lanjutkan pengajuan RFQ Anda.',
    welcomeBuyer: 'Selamat datang di Buyer Console.',
    welcomePartner: 'Selamat datang di Console Mitra.',
    buyerCreated: (company) => `Akun ${company} berhasil dibuat.`,
    partnerCreated: (company) => `Akun mitra ${company} berhasil dibuat.`,
    loggedOut: 'Anda keluar dari sesi akun.',
  },
  buyer: {
    consoleName: 'Buyer Console',
    menuAria: 'Menu Buyer Console',
    closeDrawerAria: 'Tutup menu samping',
    openDrawerAria: 'Buka menu Buyer Console',
    backToStorefront: 'Kembali ke Katalog Publik',
    publicCatalogBtn: 'Katalog Publik',
    newRfqShortBtn: '+ Buat RFQ',
    logoutAria: 'Keluar dari Buyer Console',
    tabs: {
      overview: 'Ringkasan',
      catalog: 'Katalog & Beli',
      rfq: 'Permintaan RFQ',
      contracts: 'Kontrak & Escrow',
      documents: 'Dokumen Ekspor',
      favorites: 'Favorit Saya',
    },
    overview: {
      eyebrow: 'Workspace Pembeli Internasional · Akun Simulasi',
      greeting: (name) => `Selamat datang, ${name}`,
      subtitle:
        'Kelola pengadaan komoditas ekspor, pantau alokasi split-order, dan verifikasi dokumen dalam satu layar.',
      viewCatalogBtn: 'Lihat Katalog',
      newRfqBtn: 'Buat RFQ Baru',
      activeContracts: 'Kontrak Aktif',
      awaitingEscrow: (n) => `${n} menunggu escrow`,
      escrowProtected: 'Dana Terlindungi Escrow',
      escrowStagesNote: 'Escrow · Inspeksi · Kirim',
      totalVolume: 'Total Volume Terkontrak',
      totalTransactions: (n) => `${n} total transaksi`,
      favoriteCount: 'Komoditas Favorit',
      openSavedBtn: 'Buka daftar simpan',
      pipelineTitle: 'Alur Pengadaan Ekspor Anda',
      pipelineSubtitle: 'Distribusi kontrak berdasarkan tahap transaksi saat ini.',
      manageAllBtn: 'Kelola Semua Kontrak →',
      recentTitle: 'Transaksi & Kontrak Terbaru',
      recentCount: (shown, total) => `${shown} dari ${total}`,
      emptyTitle: 'Belum ada kontrak aktif',
      emptyDesc:
        'Ajukan permintaan RFQ pertama Anda untuk mengunci stok gudang terverifikasi, atau muat 2 contoh kontrak untuk melihat alur pelacakan.',
      createFirstRfqBtn: 'Buat RFQ Pertama',
      loadSamplesBtn: 'Muat 2 Contoh Kontrak',
      colContract: 'Kontrak',
      colCommodity: 'Komoditas',
      colStage: 'Tahap',
      colVolume: 'Volume',
      colFob: 'Nilai FOB',
      sampleTag: 'Contoh',
      pctDone: (pct) => `${pct}% selesai`,
      focusTitle: 'Fokus Tindakan',
      focusSubtitle: 'Prioritas ringkas agar pengiriman berjalan tepat waktu.',
      pendingDrafts: (n) => `${n} draf menunggu deposit Escrow`,
      noPendingDrafts: 'Tidak ada draf tertunda',
      pendingDraftsDesc: 'Setor escrow simulasi untuk memicu inspeksi mutu pemasok.',
      docVaultTitle: 'Brankas Dokumen Ekspor',
      docVaultDesc: 'Proforma Invoice, COA, PEB, COO, dan B/L otomatis terbuka per tahap.',
      checkDocsBtn: 'Cek Dokumen →',
      tierAGuarantee: 'Jaminan Pemasok Tier A',
      tierADesc: 'Seluruh harga dan stok di katalog berasal dari pemasok lolos audit KYB.',
      completedCount: (n) => `${n} pengapalan selesai`,
      completedDesc: 'Seluruh dana diteruskan dan arsip dokumen tersedia.',
      quickOrderTitle: 'Pemesanan Cepat Komoditas Unggulan',
      quickOrderSubtitle: 'Pilih langsung untuk menghitung alokasi RFQ dan estimasi FOB.',
      allCommoditiesBtn: (n) => `Semua Komoditas (${n}) →`,
      stockLabel: 'Stok',
      requestRfqBtn: 'Ajukan RFQ',
    },
    catalog: {
      title: 'Katalog Komoditas Ekspor',
      subtitle: 'Stok dan harga FOB langsung terhubung dengan pembaruan gudang mitra.',
      searchPlaceholder: 'Cari nama, HS code, sertifikasi, atau grade...',
      searchAria: 'Cari komoditas di Buyer Console',
      sortAria: 'Urutkan katalog',
      sortRecommended: 'Rekomendasi',
      sortPriceAsc: 'Harga FOB Terendah',
      sortPriceDesc: 'Harga FOB Tertinggi',
      sortStockDesc: 'Stok Terbanyak',
      sortScoreDesc: 'Trust Score Tertinggi',
      categoryFilterAria: 'Filter kategori komoditas',
      emptyTitle: 'Tidak ada komoditas yang cocok',
      emptyDesc: 'Ubah kata kunci pencarian atau pilih kategori lain.',
      resetBtn: 'Reset Filter',
      favoriteAddAria: (name) => `Simpan ${name} ke favorit`,
      favoriteRemoveAria: (name) => `Hapus ${name} dari favorit`,
      perTonFob: '/ Ton FOB',
      stockLabel: 'Stok',
      detailBtn: 'Detail',
      requestRfqBtn: 'Minta RFQ',
      outOfStockBtn: 'Habis',
    },
    rfq: {
      title: 'Buat Permintaan RFQ',
      subtitle:
        'Hitung alokasi otomatis lintas gudang terverifikasi, lalu kunci kontrak digital dalam satu langkah.',
      commodityLabel: 'Komoditas Ekspor',
      stockInline: (ton, moq) => `Stok ${ton} Ton · MOQ ${moq}T`,
      volumeLabel: 'Volume Kebutuhan (Ton)',
      timelineLabel: 'Target Pengiriman',
      priorityLabel: 'Prioritas Pencocokan',
      priorityScore: 'Skor Tertinggi',
      priorityPrice: 'Harga Termurah',
      portLabel: 'Pelabuhan Tujuan (Opsional)',
      portPlaceholder: 'Contoh: Rotterdam, Jebel Ali, Shanghai',
      submitBtn: 'Hitung Alokasi Otomatis',
      readyTitle: 'Menunggu Input RFQ',
      readyDesc: 'Pilih komoditas dan volume, lalu klik tombol hitung untuk melihat pembagian pemasok.',
      resultHeading: (name) => `Rekomendasi Alokasi: ${name}`,
      resultMeta: (vol, timeline, port) => `Permintaan ${vol} Ton · ${timeline} · Tujuan ${port}`,
      statusEmpty: 'Stok Kosong',
      statusSplit: 'Split-Order Aktif',
      statusSingle: 'Pemasok Tunggal',
      scoreLabel: 'Skor',
      avgFobLabel: 'Rata-rata FOB Gabungan',
      estValueLabel: 'Estimasi Nilai Kontrak',
      shortageText: (ton) =>
        `Kekurangan ${ton} Ton dari stok saat ini. Bagian tersedia tetap dapat dikunci sekarang.`,
      fulfilledText: (ton) => `100% volume (${ton} Ton) siap dikunci dengan perlindungan Escrow.`,
      lockBtn: 'Kunci Alokasi & Lacak Kontrak',
      cancelNote: 'Stok katalog langsung diperbarui setelah kontrak dikunci.',
    },
    contracts: {
      title: 'Kontrak & Escrow',
      subtitle: 'Lacak setiap tahap dari draf kontrak, deposit escrow, inspeksi QC, hingga pengiriman.',
      loadSamplesBtn: 'Muat 2 Contoh',
      resetBtn: 'Reset Simulasi',
      newRfqBtn: 'Buat RFQ Baru',
      emptyTitle: 'Belum ada kontrak terkunci',
      emptyDesc: 'Buat permintaan RFQ atau muat 2 contoh kontrak untuk melihat pelacakan tahap.',
      listHeading: (n) => `Daftar Kontrak (${n})`,
      sampleTag: 'Contoh',
      splitShort: (n) => `Split (${n})`,
      singleShort: 'Tunggal',
      stageLabel: 'Tahap Saat Ini',
      progressLabel: 'Progres',
      estValueLabel: 'Estimasi Nilai FOB',
      totalVolumeLabel: 'Total Volume',
      avgFobLabel: 'Rata-rata FOB/Ton',
      timelineLabel: 'Target Kirim',
      portLabel: 'Pelabuhan Tujuan',
      allocationHeading: (n) => `Rincian Alokasi Pemasok (${n})`,
      colSupplier: 'Pemasok',
      colRegion: 'Wilayah',
      colScore: 'Skor',
      colVolume: 'Volume',
      colSubtotal: 'Subtotal',
      openDocsBtn: 'Buka Dokumen Ekspor',
      completedNote: 'Kontrak selesai. Seluruh dana Escrow telah diteruskan ke pemasok.',
    },
    documents: {
      title: 'Brankas Dokumen Ekspor',
      subtitle: 'Proforma Invoice, Sertifikat Escrow, COA, PEB/COO, dan Bill of Lading per kontrak.',
      contractLabel: 'Filter Kontrak',
      allHint: 'Pilih kontrak untuk melihat daftar dokumen ekspor.',
      emptyTitle: 'Belum ada dokumen kontrak',
      emptyDesc: 'Dokumen ekspor otomatis dibuat setelah Anda mengunci kontrak atau memuat contoh.',
      createRfqBtn: 'Buat RFQ Pertama',
      loadSamplesBtn: 'Muat 2 Contoh Kontrak',
      readySummary: (ready, total) => `${ready} dari ${total} dokumen siap diunduh`,
      colDoc: 'Dokumen',
      colNumber: 'Nomor Referensi',
      colStage: 'Tahap Terbuka',
      colStatus: 'Status',
      colAction: 'Aksi',
      downloadBtn: 'Unduh Ringkasan',
      downloadedMsg: (name) => `Ringkasan dokumen ${name} disiapkan.`,
      docPrefix: {
        proforma: { name: 'Proforma Invoice (PI)', desc: 'Rincian harga FOB & alokasi pemasok' },
        escrow: { name: 'Bukti Kunci Escrow', desc: 'Konfirmasi perlindungan dana pembayaran' },
        coa: { name: 'Certificate of Analysis (COA)', desc: 'Hasil uji kadar air & mutu laboratorium' },
        peb: { name: 'PEB & COO (SKA)', desc: 'Pemberitahuan Ekspor Barang & Asal Negara' },
        bl: { name: 'Bill of Lading (B/L)', desc: 'Bukti muat kapal & pengiriman ekspor' },
      },
    },
    favorites: {
      title: 'Komoditas Favorit',
      subtitle: 'Akses cepat ke komoditas ekspor yang Anda simpan untuk pengadaan berulang.',
      emptyTitle: 'Daftar favorit masih kosong',
      emptyDesc: 'Tandai komoditas di halaman Katalog & Beli untuk menyimpannya di sini.',
      browseBtn: 'Buka Katalog & Beli',
      removeBtn: 'Hapus',
      stockLabel: 'Stok',
      perTonFob: '/ Ton FOB',
      requestRfqBtn: 'Ajukan RFQ',
    },
  },
  partner: {
    consoleName: 'Console Mitra',
    menuAria: 'Menu Console Mitra',
    closeDrawerAria: 'Tutup menu samping',
    openDrawerAria: 'Buka menu Console Mitra',
    backToStorefront: 'Kembali ke Katalog Publik',
    publicCatalogBtn: 'Katalog Publik',
    addStockShortBtn: 'Tambah Stok',
    logoutAria: 'Keluar dari Console Mitra',
    tabs: {
      overview: 'Ringkasan',
      inventory: 'Produk & Stok',
      orders: 'Pesanan Masuk',
      kyb: 'Verifikasi KYB',
      profile: 'Profil & Escrow',
    },
    overview: {
      eyebrow: (role) => `Operasional ${role} · Data Simulasi`,
      title: (name) => `Dashboard ${name}`,
      subtitleAuditor:
        'Pantau stok nasional terverifikasi, pesanan aktif, dan setujui dokumen KYB pemasok dalam satu layar.',
      subtitleSupplier:
        'Perbarui stok dan harga FOB gudang, proses pesanan split-order, serta jaga skor kepatuhan KYB Anda.',
      manageStockBtn: 'Kelola Stok',
      viewOrdersBtn: 'Lihat Pesanan',
      verifyKybBtn: 'Verifikasi KYB',
      totalStockLabel: 'Total Stok Aktif',
      warehouseSlotsNote: (n) => `${n} gudang terdaftar`,
      activeOrdersLabel: 'Pesanan Berjalan',
      incomingOrdersNote: (n) => `${n} total kontrak`,
      grossValueLabel: 'Nilai Transaksi',
      splitOrdersNote: 'Termasuk skema split-order',
      trustScoreLabel: 'Skor Kepercayaan KYB',
      kybVerifiedNote: (v, t) => `${v}/${t} dokumen terverifikasi`,
      pipelineTitle: 'Tahapan Pesanan Masuk',
      pipelineSubtitle: 'Distribusi kontrak ekspor yang menunggu tindakan mitra.',
      allOrdersBtn: 'Semua Pesanan →',
      recentTitle: 'Pesanan & Alokasi Terbaru',
      emptyTitle: 'Belum ada pesanan masuk',
      emptyDesc:
        'Pesanan dari Buyer akan muncul otomatis di sini. Muat 2 contoh pesanan untuk menguji alur pemenuhan.',
      loadSamplesBtn: 'Muat 2 Contoh Pesanan',
      colContract: 'Kontrak',
      colCommodity: 'Komoditas',
      colStage: 'Tahap',
      colVolume: 'Volume',
      colValue: 'Nilai FOB',
      sampleTag: 'Contoh',
      readinessTitle: 'Kesiapan Operasional',
      readinessSubtitle: 'Prioritas harian gudang dan kepatuhan dokumen.',
      stockHealthy: (n) => `${n} slot gudang stok aman`,
      stockLowWarning: (n) => `${n} gudang stok menipis (≤ 20 T)`,
      stockLowDesc: 'Perbarui kapasitas agar tetap diprioritaskan di mesin RFQ.',
      checkStockBtn: 'Cek Stok Gudang →',
      kybChecklistTitle: 'Status Kepatuhan KYB',
      kybAllVerified: 'Seluruh dokumen KYB aktif & terverifikasi.',
      kybPendingNote: (n) => `${n} dokumen menunggu audit atau pembaruan.`,
      openKybBtn: 'Buka Dokumen KYB →',
      escrowTitle: 'Pencairan Escrow Otomatis',
      escrowDesc: 'Dana diteruskan ke rekening terdaftar setelah Buyer konfirmasi barang diterima.',
    },
    inventory: {
      title: 'Manajemen Produk & Stok Gudang',
      subtitle:
        'Setiap perubahan kapasitas atau harga FOB langsung tersinkronisasi ke Katalog Publik dan Buyer Console.',
      addBatchBtn: 'Tambah Batch Gudang',
      searchPlaceholder: 'Cari komoditas, kode pemasok, atau sentra wilayah...',
      categoryFilterAria: 'Filter kategori komoditas',
      auditorNotice:
        'Mode Auditor: Anda dapat meninjau seluruh stok gudang; pengeditan kapasitas dikunci untuk peran pemasok.',
      warehouseCount: (n) => `${n} gudang`,
      totalStock: (ton) => `${ton} Ton`,
      lowestFob: (price) => `FOB mulai ${price}/T`,
      colSupplier: 'Kode Gudang',
      colRegion: 'Sentra Wilayah',
      colScore: 'Skor',
      colStock: 'Stok (Ton)',
      colFob: 'Harga FOB (USD)',
      colStatus: 'Status',
      colAction: 'Aksi',
      statusLow: 'Menipis',
      statusReady: 'Siap Ekspor',
      statusEmpty: 'Habis',
      editBtn: 'Ubah',
      saveBtn: 'Simpan',
      cancelBtn: 'Batal',
      stockUnit: 'Ton',
      addModalTitle: 'Tambah Batch Gudang Baru',
      addModalSubtitle: 'Slot gudang baru akan langsung tampil pada pencocokan RFQ otomatis.',
      commodityLabel: 'Pilih Komoditas',
      regionLabel: 'Sentra Wilayah',
      regionPlaceholder: 'Contoh: Sentra Sulawesi Utara',
      capacityLabel: 'Kapasitas Tersedia (Ton)',
      priceLabel: 'Harga FOB per Ton (USD)',
      addSubmitBtn: 'Tambahkan ke Katalog',
    },
    orders: {
      title: 'Pesanan Masuk & Pemenuhan',
      subtitle: 'Tinjau pembagian split-order, konfirmasi kesiapan QC, dan perbarui status pengiriman.',
      loadSamplesBtn: 'Muat 2 Contoh Pesanan',
      emptyTitle: 'Belum ada pesanan masuk',
      emptyDesc: 'Muat 2 contoh pesanan atau tunggu pengajuan RFQ terkunci dari Buyer.',
      listHeading: (n) => `Antrean Pesanan (${n})`,
      sampleTag: 'Contoh',
      splitTag: (n) => `Split (${n})`,
      singleTag: 'Tunggal',
      stageLabel: 'Tahap Pemenuhan',
      volumeLabel: 'Total Volume',
      valueLabel: 'Total Nilai FOB',
      avgFobLabel: 'Rata-rata FOB/Ton',
      timelineLabel: 'Target Kirim',
      portLabel: 'Pelabuhan Tujuan',
      supplierSplitHeading: (n) => `Pembagian Pemasok (${n})`,
      colSupplier: 'Pemasok',
      colRegion: 'Wilayah',
      colScore: 'Skor',
      colVolume: 'Volume',
      colSubtotal: 'Subtotal',
      completedNote: 'Pengiriman selesai dan dana Escrow telah dicairkan.',
      escrowReleased: 'Escrow Selesai',
    },
    kyb: {
      title: 'Verifikasi Legalitas (KYB) & Trust Score',
      subtitleAuditor: 'Mode Auditor aktif: Tinjau dan setujui dokumen legalitas pemasok.',
      subtitleSupplier: 'Unggah pembaruan dokumen legalitas untuk menjaga status Tier A.',
      trustScoreLabel: 'Skor Kepercayaan',
      tierLabel: 'Tier A · Prioritas Ekspor',
      verifiedCountLabel: 'Kelengkapan Dokumen',
      docsSummary: (v, t) => `${v} dari ${t} dokumen terverifikasi`,
      updatedLabel: 'Diperbarui:',
      expiryLabel: 'Masa Berlaku:',
      uploadBtn: 'Unggah Pembaruan',
      approveBtn: 'Setujui (Audit)',
      verifiedBadge: 'Terverifikasi',
      auditorNotice:
        'Sebagai Auditor / Regulator, Anda dapat menyetujui dokumen berstatus Menunggu Audit atau Perlu Diperbarui.',
    },
    profile: {
      title: 'Profil Perusahaan & Rekening Escrow',
      subtitle: 'Informasi entitas eksportir dan tujuan pencairan dana Escrow otomatis.',
      companySectionTitle: 'Identitas Perusahaan',
      companyNameLabel: 'Nama Resmi Perusahaan',
      nibLabel: 'Nomor Induk Berusaha (NIB)',
      npwpLabel: 'NPWP Korporat',
      portLabel: 'Pelabuhan Muat Utama',
      picEmailLabel: 'Email PIC Ekspor',
      escrowSectionTitle: 'Rekening Pencairan Escrow',
      escrowNote: 'Data tersimpan lokal untuk simulasi transaksi.',
      bankNameLabel: 'Bank Tujuan',
      accountNumberLabel: 'Nomor Rekening',
      accountHolderLabel: 'Nama Pemilik Rekening',
      saveBtn: 'Simpan Perubahan',
      savedNotice: 'Perubahan tersimpan.',
    },
  },
};

const en: TranslationTree = {
  docTitle: 'NusantaraTrade B2B — National Verified Export Aggregator',
  nav: {
    ariaLabel: 'Main navigation',
    mobileAriaLabel: 'Mobile navigation',
    home: 'Home',
    products: 'Products',
    kyb: 'KYB Suppliers',
    rfq: 'Auto RFQ',
    buyerLogin: 'Buyer Sign In',
    partnerLogin: 'Partner Sign In',
    buyerConsole: 'Buyer Console',
    partnerConsole: 'Partner Console',
    logout: 'Sign Out',
    openMenu: 'Open navigation menu',
    closeMenu: 'Close navigation menu',
    languageLabel: 'Select language',
  },
  hero: {
    searchModeAria: 'Marketplace search mode',
    tabProducts: 'Commodities',
    tabSuppliers: 'Verified Suppliers',
    searchPlaceholderProducts: 'Search commodities, certifications, or HS code...',
    searchPlaceholderSuppliers: 'Search region, loading port, or supplier ID...',
    searchAriaProducts: 'Search commodities, certifications, or HS code',
    searchAriaSuppliers: 'Search region, loading port, or supplier code',
    searchBtn: 'Search',
    popularSearches: 'Popular searches:',
    categoriesTitle: 'Export Categories',
    categoriesAria: 'Commodity categories',
    escrowTitle: 'Active Escrow Protection',
    escrowDesc: 'Funds remain locked until QC inspection, PEB, and Bill of Lading are verified.',
    eyebrow: 'Verified National B2B Export Aggregator',
    titlePrefix: 'Source Premier ',
    titleHighlight: 'Indonesian',
    titleSuffix: ' Commodities Direct from Verified Warehouses',
    subtitle:
      'Compare FOB pricing, check live stock across production hubs, and consolidate supply automatically via',
    subtitleSplit: 'split-order',
    subtitleEscrow: 'with escrow payment protection.',
    ctaCatalog: 'Browse Product Catalog',
    ctaRfq: 'Submit Auto RFQ',
    metrics: {
      suppliersLabel: 'Verified Suppliers',
      suppliersNote: '100% KYB audited',
      stockLabel: 'Active Catalog Stock',
      stockSynced: 'Synced live today',
      stockLocked: (n) => `${n} contract${n === 1 ? '' : 's'} locked`,
      complianceLabel: 'Average Compliance',
      complianceNote: 'Tier A priority standard',
      escrowLabel: 'Escrow Protected',
      escrowNote: '0% payment default disputes',
    },
    tonUnit: 'Tons',
  },
  catalog: {
    eyebrow: 'National Aggregated Catalog',
    title: 'Verified Export Commodities',
    showingCount: (shown, total) =>
      `Showing ${shown} of ${total} commodities with real-time warehouse stock sync.`,
    sortLabel: 'Sort by',
    sortRecommended: 'Recommended',
    sortPriceAsc: 'Lowest FOB Price',
    sortPriceDesc: 'Highest FOB Price',
    sortStockDesc: 'Highest Stock',
    sortScoreDesc: 'Highest Trust Score',
    categoryFilterAria: 'Filter commodity category',
    filterPrefix: (mode) => (mode === 'suppliers' ? 'Supplier filter:' : 'Product filter:'),
    resetFilter: 'Reset Filters',
    emptyTitle: 'No commodities found',
    emptyDesc: 'Try adjusting your search keywords, search mode, or selected category.',
    viewDetailAria: (name) => `View details for ${name}`,
    perTonFob: '/ Ton FOB',
    stockLabel: 'Stock',
    activeWarehouses: (n) => `${n} active warehouse${n === 1 ? '' : 's'}`,
    moistureLabel: 'Moisture',
    detailCoaBtn: 'Specs & COA',
    requestRfqBtn: 'Request RFQ',
    outOfStockBtn: 'Out of Stock',
  },
  detailModal: {
    closeAria: 'Close commodity details',
    hsCode: 'HS Code',
    coaValid: 'COA Valid Until',
    certifications: 'Verified Certifications',
    scoreLabel: 'Score',
    gradeLabel: 'Export Grade',
    moistureLabel: 'Moisture',
    packagingLabel: 'Export Packaging',
    leadTimeLabel: 'Estimated Lead Time',
    loadingPortLabel: 'Main Loading Port',
    warehousesHeading: 'Verified Supplier Warehouse Allocation',
    colSupplier: 'Supplier ID',
    colRegion: 'Region',
    colStock: 'Stock',
    colFob: 'FOB/Ton',
    matchRfqBtn: 'Match Volume in RFQ',
    outOfStockBtn: 'All Stock Locked',
    closeBtn: 'Close',
  },
  kyb: {
    eyebrow: 'Compliance & Audit Module',
    title: 'Supplier Verification (KYB) & Dynamic Trust Score',
    subtitle:
      'Every onboarded supplier passes three strict verification stages. Select a stage below to inspect the trust score weighting breakdown.',
    groupAria: 'KYB verification stages',
    exampleScoreTitle: 'Sample Selected Supplier Score',
    tierBadge: 'Tier A — National Export Priority',
    steps: [
      {
        weightLabel: 'Step 1 • 30%',
        cardTitle: 'Document Digitization',
        cardDescription:
          'Automated OCR validation of business license (NIB), tax ID (NPWP), export permits, and active lab COA certificates.',
        badge: 'Stage 1 Active · Weight 30%',
        title: 'Document & Legal Validation Breakdown',
        description:
          'Our system validates company legal records in real time against regulatory registries to confirm tax compliance and export licensing before listing.',
        metrics: [
          'Active NIB & NPWP OCR Validation',
          'Export License & Lab COA Certificates',
          'Tax Compliance Track Record',
        ],
        scoreLabel: 'Legality',
      },
      {
        weightLabel: 'Step 2 • 35%',
        cardTitle: 'Physical & Capacity Audit',
        cardDescription:
          'On-site warehouse inspection, IoT scale/stock calibration, and monthly production capacity verification.',
        badge: 'Stage 2 Active · Weight 35%',
        title: 'Physical Audit & Warehouse Sensor Breakdown',
        description:
          'Independent auditors verify real production capacity and calibrate digital stock feeds so availability figures remain trustworthy.',
        metrics: [
          'Warehouse Stock Sensor (IoT) Accuracy',
          'Hygiene & Storage Standards',
          'Monthly Capacity Verification',
        ],
        scoreLabel: 'Physical Audit',
      },
      {
        weightLabel: 'Step 3 • 35%',
        cardTitle: 'Dynamic Trust Score',
        cardDescription:
          'Automatically updated from response speed, on-time shipment records, and verified global buyer reviews.',
        badge: 'Stage 3 Active · Weight 35%',
        title: 'Performance & Dynamic Trust Score Breakdown',
        description:
          'Trust scores refresh automatically after each completed shipment. Fast-responding, punctual suppliers earn priority in the RFQ matching engine.',
        metrics: [
          'On-Time Shipment Performance',
          'RFQ Response Speed (< 4 Hours)',
          'Global Buyer Quality Satisfaction',
        ],
        scoreLabel: 'Performance',
      },
    ],
  },
  rfq: {
    eyebrow: 'Auto-Matching Engine',
    title: 'Submit RFQ & Automated Matching',
    subtitlePre:
      'Enter your target commodity and volume. Our engine matches top verified inventory and activates',
    subtitlePost: 'when order volume exceeds a single supplier’s capacity.',
    commodityLabel: 'Select Commodity',
    stockInline: (ton, moq) => `Stock: ${ton} Tons · MOQ ${moq}T`,
    volumeLabel: 'Volume (Tons)',
    volumePlaceholder: 'e.g. 45',
    timelineLabel: 'Target Delivery',
    priorityLabel: 'Matching Priority',
    priorityAria: 'Supplier matching priority',
    priorityScore: 'Highest Score',
    priorityPrice: 'Lowest Price',
    portLabel: 'Destination Port (Optional)',
    portPlaceholder: 'e.g. Rotterdam, Jebel Ali, Shanghai',
    authNotice: 'Sign in or create a Buyer account to submit and lock an RFQ.',
    submitBtn: 'Find Automated Match',
    submitAuthBtn: 'Sign In / Sign Up & Submit RFQ',
    readyTitle: 'Ready to Match Supply',
    readyDescPre: 'Configure commodity and volume on the left (try entering ',
    readyDescHighlight: '45 Tons',
    readyDescPost: ' for Dried Nutmeg to see automatic split-order allocation).',
    resultHeading: (name) => `Match Result: ${name}`,
    resultMeta: (vol, timeline, port) => `Request ${vol} Tons · Target ${timeline} · Port ${port}`,
    statusEmpty: 'Out of Stock',
    statusSplit: 'Split-Order Active',
    statusSingle: 'Single Supplier Match',
    scoreLabel: 'Score',
    avgFobLabel: 'Blended Average FOB',
    estValueLabel: 'Estimated Contract Value',
    shortagePre: (ton) => `Shortfall of ${ton} Tons against current warehouse stock.`,
    shortagePost:
      ' Available allocation can still be locked while the remainder opens for Tier A pre-order.',
    fulfilledPre: (ton) => `100% of volume (${ton} Tons) matched from verified warehouse stock.`,
    fulfilledPost: ' Ready to lock under Escrow protection.',
    lockBtn: 'Lock Allocation & Create Digital Contract',
    lockedHeading: (count) => `Locked Digital Contract Drafts (${count})`,
    lockedDesc: 'Catalog inventory has been deducted based on allocations stored on this device.',
    resetBtn: 'Reset Simulated Stock',
    colCode: 'Draft ID',
    colCommodity: 'Commodity',
    colScheme: 'Scheme',
    colDest: 'Destination & Target',
    colVolume: 'Volume',
    colFob: 'Est. FOB',
    splitLabel: (n) => `Split-Order (${n} suppliers)`,
    singleLabel: 'Single Supplier',
  },
  footer: {
    description:
      'National B2B export aggregator supporting supply chain transparency, tax compliance, and export-grade quality standards for Indonesian commodities worldwide.',
    navTitle: 'Platform Navigation',
    navHome: 'Home',
    navCatalog: 'Live Catalog & Stock',
    navKyb: 'Verification & Trust Score',
    navRfq: 'RFQ Matching Engine',
    complianceTitle: 'Compliance & Regulation',
    complianceDesc:
      'Built to align with digital export invoicing, customs validation (PEB), and audited escrow payment protection.',
    complianceBadge: 'Verified National Export Standards',
    copyright: '© 2026 NusantaraTrade B2B Indonesia. All rights reserved.',
    tagline: 'Building Transparent Export Ecosystems',
  },
  login: {
    closeAria: 'Close authentication modal',
    buyerLoginTitle: 'Buyer Console Sign In',
    buyerSignupTitle: 'Create Buyer Account',
    partnerLoginTitle: 'Partner & Auditor Portal',
    partnerSignupTitle: 'Create Partner Account',
    buyerSubtitle: 'Manage RFQ requests, escrow contracts, and export documents.',
    partnerSubtitle: 'Access supplier inventory operations or KYB audit approvals.',
    tabAria: 'Choose sign in or create account',
    tabLogin: 'Sign In',
    tabSignup: 'Sign Up',
    roleLabel: 'Account Role',
    companyLabel: 'Company Name',
    companyPlaceholderBuyer: 'Global Spice Trading Ltd.',
    companyPlaceholderPartner: 'CV Rempah Nusantara',
    emailLabelBuyer: 'Buyer Company Email',
    emailLabelPartner: 'Partner Corporate Email',
    emailPlaceholderBuyer: 'buyer@company.com',
    emailPlaceholderPartner: 'name@company.co.id',
    passwordLabel: 'Password',
    passwordPlaceholderSignup: 'At least 6 characters',
    submitBuyerLogin: 'Sign In to Buyer Console',
    submitBuyerLoginRfq: 'Sign In & Continue RFQ',
    submitBuyerSignup: 'Create Buyer Account',
    submitBuyerSignupRfq: 'Sign Up & Continue RFQ',
    submitPartnerLogin: 'Sign In to Partner Portal',
    submitPartnerSignup: 'Create Partner Account',
    demoBuyerBtn: 'Quick Fill Demo Buyer Account',
    demoPartnerBtn: 'Quick Fill Demo Supplier Account',
    googleBtn: 'Continue with Google',
    googleLoading: 'Connecting to Google...',
    orDivider: 'or use local demo mode',
    googleFailed: 'Google sign-in failed. Please try again.',
    googleUnauthorizedDomain: (domain) =>
      `Domain "${domain}" is not authorized in Firebase Authentication. Add it under Firebase Console → Authentication → Settings → Authorized domains.`,
    googlePopupBlocked:
      'The Google sign-in popup was blocked by your browser. Please allow pop-ups and try again.',
    googlePopupClosed: 'The Google sign-in popup was closed before completing sign-in.',
    googleProviderDisabled:
      'Google Sign-In is not enabled in Firebase Console. Enable it under Authentication → Sign-in method.',
    switchToPartnerPrompt: 'Are you a supplier or auditor?',
    switchToPartnerBtn: 'Sign in as Partner',
    switchToBuyerPrompt: 'Looking to buy commodities?',
    switchToBuyerBtn: 'Sign in as Buyer',
    rfqBannerDefault: 'Sign in or create a Buyer account first to submit an RFQ request.',
    rfqBannerAutoMatch: (name) =>
      `Sign in or create a Buyer account to run automated RFQ matching (${name}).`,
    rfqBannerWithCommodity: (name) =>
      `Sign in or create a Buyer account first to request an RFQ for ${name}.`,
    errInvalidEmail: 'Please enter a valid company email address.',
    errShortPassword: 'Password must be at least 6 characters.',
    errShortCompany: 'Company name must be at least 3 characters.',
    errEmailExists: 'This email is already registered. Please switch to Sign In.',
    errWrongPassword: 'Incorrect password for this registered account.',
  },
  toasts: {
    commoditySelectedRfq: 'Commodity selected in the RFQ form.',
    invalidCommodity: 'Please select a valid commodity.',
    requestFailed: 'Unable to process this request.',
    matchingDone: 'Automated matching completed.',
    draftCreated: (code) => `Contract draft ${code} created & stock locked.`,
    contractStageUpdated: (code, stage) => `${code} updated to ${stage}.`,
    sampleLoadedPartner: '2 sample orders loaded into Partner Console.',
    sampleLoadedBuyer: '2 sample contracts loaded into Buyer Console.',
    favoriteRemoved: 'Removed from saved favorites.',
    favoriteAdded: 'Saved to favorites.',
    slotUpdated: (id) => `Stock & pricing updated for warehouse #${id}.`,
    slotAdded: (id) => `New warehouse #${id} added to the catalog.`,
    kybUploaded: 'Document updated (simulated) & queued for audit.',
    kybVerified: 'KYB document approved.',
    profileSaved: 'Company profile & escrow bank details saved.',
    simulationsReset: 'Simulated stock restored to initial defaults.',
    loggedInRfqReady: 'Signed in. Your RFQ matching result is ready.',
    loggedInRfqContinue: 'Signed in. Please continue submitting your RFQ.',
    welcomeBuyer: 'Welcome to Buyer Console.',
    welcomePartner: 'Welcome to Partner Console.',
    buyerCreated: (company) => `Account for ${company} created successfully.`,
    partnerCreated: (company) => `Partner account for ${company} created successfully.`,
    loggedOut: 'You have been signed out.',
  },
  buyer: {
    consoleName: 'Buyer Console',
    menuAria: 'Buyer Console menu',
    closeDrawerAria: 'Close side menu',
    openDrawerAria: 'Open Buyer Console menu',
    backToStorefront: 'Back to Public Catalog',
    publicCatalogBtn: 'Public Catalog',
    newRfqShortBtn: '+ New RFQ',
    logoutAria: 'Sign out of Buyer Console',
    tabs: {
      overview: 'Overview',
      catalog: 'Catalog & Buy',
      rfq: 'RFQ Requests',
      contracts: 'Contracts & Escrow',
      documents: 'Export Documents',
      favorites: 'Saved Favorites',
    },
    overview: {
      eyebrow: 'International Buyer Workspace · Simulated Account',
      greeting: (name) => `Welcome back, ${name}`,
      subtitle:
        'Manage export sourcing, monitor split-order allocations, and verify trade documents in one view.',
      viewCatalogBtn: 'Browse Catalog',
      newRfqBtn: 'Create New RFQ',
      activeContracts: 'Active Contracts',
      awaitingEscrow: (n) => `${n} awaiting escrow`,
      escrowProtected: 'Escrow Protected Value',
      escrowStagesNote: 'Escrow · QC · Shipping',
      totalVolume: 'Total Contracted Volume',
      totalTransactions: (n) => `${n} total transactions`,
      favoriteCount: 'Saved Commodities',
      openSavedBtn: 'Open saved list',
      pipelineTitle: 'Your Export Procurement Pipeline',
      pipelineSubtitle: 'Contract distribution across active transaction stages.',
      manageAllBtn: 'Manage All Contracts →',
      recentTitle: 'Recent Contracts & Transactions',
      recentCount: (shown, total) => `${shown} of ${total}`,
      emptyTitle: 'No active contracts yet',
      emptyDesc:
        'Submit your first RFQ to lock verified warehouse stock, or load 2 sample contracts to explore tracking.',
      createFirstRfqBtn: 'Create First RFQ',
      loadSamplesBtn: 'Load 2 Sample Contracts',
      colContract: 'Contract',
      colCommodity: 'Commodity',
      colStage: 'Stage',
      colVolume: 'Volume',
      colFob: 'FOB Value',
      sampleTag: 'Sample',
      pctDone: (pct) => `${pct}% complete`,
      focusTitle: 'Action Focus',
      focusSubtitle: 'Key priorities to keep shipments on schedule.',
      pendingDrafts: (n) => `${n} draft${n === 1 ? '' : 's'} awaiting Escrow deposit`,
      noPendingDrafts: 'No pending drafts',
      pendingDraftsDesc: 'Deposit simulated escrow to trigger supplier quality inspection.',
      docVaultTitle: 'Export Document Vault',
      docVaultDesc: 'Proforma Invoice, COA, PEB, COO, and B/L unlock automatically by stage.',
      checkDocsBtn: 'Open Documents →',
      tierAGuarantee: 'Tier A Supplier Guarantee',
      tierADesc: 'All listed pricing and stock come from KYB-audited verified suppliers.',
      completedCount: (n) => `${n} shipment${n === 1 ? '' : 's'} completed`,
      completedDesc: 'All funds released and archive documents are ready.',
      quickOrderTitle: 'Quick Order Featured Commodities',
      quickOrderSubtitle: 'Jump directly into RFQ allocation and FOB estimation.',
      allCommoditiesBtn: (n) => `All Commodities (${n}) →`,
      stockLabel: 'Stock',
      requestRfqBtn: 'Request RFQ',
    },
    catalog: {
      title: 'Export Commodity Catalog',
      subtitle: 'Stock levels and FOB pricing stay synced with live partner warehouse updates.',
      searchPlaceholder: 'Search name, HS code, certification, or grade...',
      searchAria: 'Search commodities in Buyer Console',
      sortAria: 'Sort catalog',
      sortRecommended: 'Recommended',
      sortPriceAsc: 'Lowest FOB Price',
      sortPriceDesc: 'Highest FOB Price',
      sortStockDesc: 'Highest Stock',
      sortScoreDesc: 'Highest Trust Score',
      categoryFilterAria: 'Filter commodity category',
      emptyTitle: 'No matching commodities',
      emptyDesc: 'Adjust your search keyword or pick a different category.',
      resetBtn: 'Reset Filters',
      favoriteAddAria: (name) => `Save ${name} to favorites`,
      favoriteRemoveAria: (name) => `Remove ${name} from favorites`,
      perTonFob: '/ Ton FOB',
      stockLabel: 'Stock',
      detailBtn: 'Specs',
      requestRfqBtn: 'Request RFQ',
      outOfStockBtn: 'Out of Stock',
    },
    rfq: {
      title: 'Create RFQ Request',
      subtitle:
        'Calculate automated allocation across verified warehouses and lock your contract in one step.',
      commodityLabel: 'Export Commodity',
      stockInline: (ton, moq) => `Stock ${ton}T · MOQ ${moq}T`,
      volumeLabel: 'Required Volume (Tons)',
      timelineLabel: 'Target Delivery',
      priorityLabel: 'Matching Priority',
      priorityScore: 'Highest Score',
      priorityPrice: 'Lowest Price',
      portLabel: 'Destination Port (Optional)',
      portPlaceholder: 'e.g. Rotterdam, Jebel Ali, Shanghai',
      submitBtn: 'Calculate Auto Allocation',
      readyTitle: 'Awaiting RFQ Input',
      readyDesc: 'Choose a commodity and volume, then calculate to inspect supplier allocation.',
      resultHeading: (name) => `Recommended Allocation: ${name}`,
      resultMeta: (vol, timeline, port) => `Request ${vol} Tons · ${timeline} · Port ${port}`,
      statusEmpty: 'Out of Stock',
      statusSplit: 'Split-Order Active',
      statusSingle: 'Single Supplier',
      scoreLabel: 'Score',
      avgFobLabel: 'Blended Avg FOB',
      estValueLabel: 'Estimated Contract Value',
      shortageText: (ton) =>
        `Shortfall of ${ton} Tons against current stock. Available portion can still be locked now.`,
      fulfilledText: (ton) => `100% of volume (${ton} Tons) is ready to lock under Escrow.`,
      lockBtn: 'Lock Allocation & Track Contract',
      cancelNote: 'Catalog inventory updates immediately once locked.',
    },
    contracts: {
      title: 'Contracts & Escrow',
      subtitle: 'Track every stage from draft contract and escrow funding to QC and ocean transit.',
      loadSamplesBtn: 'Load 2 Samples',
      resetBtn: 'Reset Simulation',
      newRfqBtn: 'New RFQ',
      emptyTitle: 'No locked contracts yet',
      emptyDesc: 'Create an RFQ or load 2 sample contracts to explore milestone tracking.',
      listHeading: (n) => `Contracts (${n})`,
      sampleTag: 'Sample',
      splitShort: (n) => `Split (${n})`,
      singleShort: 'Single',
      stageLabel: 'Current Stage',
      progressLabel: 'Progress',
      estValueLabel: 'Estimated FOB Value',
      totalVolumeLabel: 'Total Volume',
      avgFobLabel: 'Blended FOB/Ton',
      timelineLabel: 'Target Delivery',
      portLabel: 'Destination Port',
      allocationHeading: (n) => `Supplier Allocation Breakdown (${n})`,
      colSupplier: 'Supplier',
      colRegion: 'Region',
      colScore: 'Score',
      colVolume: 'Volume',
      colSubtotal: 'Subtotal',
      openDocsBtn: 'Open Export Documents',
      completedNote: 'Contract completed. Escrow funds have been released to suppliers.',
    },
    documents: {
      title: 'Export Document Vault',
      subtitle: 'Proforma Invoice, Escrow Receipt, COA, PEB/COO, and Bill of Lading per contract.',
      contractLabel: 'Contract Filter',
      allHint: 'Choose a contract to view its export document checklist.',
      emptyTitle: 'No contract documents yet',
      emptyDesc: 'Export documents are automatically generated after locking a contract.',
      createRfqBtn: 'Create First RFQ',
      loadSamplesBtn: 'Load 2 Sample Contracts',
      readySummary: (ready, total) => `${ready} of ${total} documents ready`,
      colDoc: 'Document',
      colNumber: 'Reference No.',
      colStage: 'Unlock Stage',
      colStatus: 'Status',
      colAction: 'Action',
      downloadBtn: 'Download Summary',
      downloadedMsg: (name) => `Document summary for ${name} prepared.`,
      docPrefix: {
        proforma: { name: 'Proforma Invoice (PI)', desc: 'FOB pricing & supplier allocation summary' },
        escrow: { name: 'Escrow Lock Receipt', desc: 'Confirmation of protected payment funds' },
        coa: { name: 'Certificate of Analysis (COA)', desc: 'Moisture & export lab grade report' },
        peb: { name: 'PEB & COO (Certificate of Origin)', desc: 'Export declaration & origin proof' },
        bl: { name: 'Bill of Lading (B/L)', desc: 'Ocean freight & loading confirmation' },
      },
    },
    favorites: {
      title: 'Saved Commodities',
      subtitle: 'Quick access to commodities saved for repeat procurement.',
      emptyTitle: 'Your favorites list is empty',
      emptyDesc: 'Bookmark commodities from Catalog & Buy to keep them handy here.',
      browseBtn: 'Open Catalog & Buy',
      removeBtn: 'Remove',
      stockLabel: 'Stock',
      perTonFob: '/ Ton FOB',
      requestRfqBtn: 'Request RFQ',
    },
  },
  partner: {
    consoleName: 'Partner Console',
    menuAria: 'Partner Console menu',
    closeDrawerAria: 'Close side menu',
    openDrawerAria: 'Open Partner Console menu',
    backToStorefront: 'Back to Public Catalog',
    publicCatalogBtn: 'Public Catalog',
    addStockShortBtn: 'Add Stock',
    logoutAria: 'Sign out of Partner Console',
    tabs: {
      overview: 'Overview',
      inventory: 'Products & Stock',
      orders: 'Incoming Orders',
      kyb: 'KYB Verification',
      profile: 'Profile & Escrow',
    },
    overview: {
      eyebrow: (role) => `${role} Operations · Simulated Data`,
      title: (name) => `${name} Dashboard`,
      subtitleAuditor:
        'Monitor verified national stock, active orders, and approve supplier KYB documents in one place.',
      subtitleSupplier:
        'Update warehouse stock and FOB pricing, fulfill split-orders, and maintain KYB compliance.',
      manageStockBtn: 'Manage Stock',
      viewOrdersBtn: 'View Orders',
      verifyKybBtn: 'Review KYB',
      totalStockLabel: 'Total Active Stock',
      warehouseSlotsNote: (n) => `${n} registered warehouses`,
      activeOrdersLabel: 'Active Orders',
      incomingOrdersNote: (n) => `${n} total contracts`,
      grossValueLabel: 'Gross Order Value',
      splitOrdersNote: 'Includes split-order contracts',
      trustScoreLabel: 'KYB Trust Score',
      kybVerifiedNote: (v, t) => `${v}/${t} documents verified`,
      pipelineTitle: 'Incoming Order Pipeline',
      pipelineSubtitle: 'Export contract distribution awaiting partner action.',
      allOrdersBtn: 'All Orders →',
      recentTitle: 'Recent Orders & Allocations',
      emptyTitle: 'No incoming orders yet',
      emptyDesc:
        'Locked buyer orders appear here automatically. Load 2 sample orders to test fulfillment.',
      loadSamplesBtn: 'Load 2 Sample Orders',
      colContract: 'Contract',
      colCommodity: 'Commodity',
      colStage: 'Stage',
      colVolume: 'Volume',
      colValue: 'FOB Value',
      sampleTag: 'Sample',
      readinessTitle: 'Operational Readiness',
      readinessSubtitle: 'Daily warehouse priorities and document compliance.',
      stockHealthy: (n) => `${n} warehouse slots well stocked`,
      stockLowWarning: (n) => `${n} warehouse slot${n === 1 ? '' : 's'} running low (≤ 20 T)`,
      stockLowDesc: 'Replenish capacity to maintain priority in automated RFQ matching.',
      checkStockBtn: 'Check Warehouse Stock →',
      kybChecklistTitle: 'KYB Compliance Status',
      kybAllVerified: 'All KYB documents are active and verified.',
      kybPendingNote: (n) => `${n} document${n === 1 ? '' : 's'} pending audit or update.`,
      openKybBtn: 'Open KYB Documents →',
      escrowTitle: 'Automated Escrow Settlement',
      escrowDesc: 'Funds disburse to your verified bank account upon buyer delivery confirmation.',
    },
    inventory: {
      title: 'Product & Warehouse Stock Management',
      subtitle:
        'Every capacity or FOB price update syncs immediately to the Public Catalog and Buyer Console.',
      addBatchBtn: 'Add Warehouse Batch',
      searchPlaceholder: 'Search commodity, supplier ID, or region...',
      categoryFilterAria: 'Filter commodity category',
      auditorNotice:
        'Auditor Mode: You may inspect all warehouse stock; capacity edits are reserved for suppliers.',
      warehouseCount: (n) => `${n} warehouse${n === 1 ? '' : 's'}`,
      totalStock: (ton) => `${ton} Tons`,
      lowestFob: (price) => `From ${price}/T FOB`,
      colSupplier: 'Warehouse ID',
      colRegion: 'Region',
      colScore: 'Score',
      colStock: 'Stock (Tons)',
      colFob: 'FOB Price (USD)',
      colStatus: 'Status',
      colAction: 'Action',
      statusLow: 'Low Stock',
      statusReady: 'Ready',
      statusEmpty: 'Empty',
      editBtn: 'Edit',
      saveBtn: 'Save',
      cancelBtn: 'Cancel',
      stockUnit: 'Tons',
      addModalTitle: 'Add New Warehouse Batch',
      addModalSubtitle: 'New warehouse capacity appears immediately in automated RFQ matching.',
      commodityLabel: 'Select Commodity',
      regionLabel: 'Production Region',
      regionPlaceholder: 'e.g. North Sulawesi Hub',
      capacityLabel: 'Available Capacity (Tons)',
      priceLabel: 'FOB Price per Ton (USD)',
      addSubmitBtn: 'Add to Catalog',
    },
    orders: {
      title: 'Incoming Orders & Fulfillment',
      subtitle: 'Review split-order shares, confirm QC readiness, and update shipment status.',
      loadSamplesBtn: 'Load 2 Sample Orders',
      emptyTitle: 'No incoming orders yet',
      emptyDesc: 'Load 2 sample orders or wait for locked buyer RFQ contracts.',
      listHeading: (n) => `Order Queue (${n})`,
      sampleTag: 'Sample',
      splitTag: (n) => `Split (${n})`,
      singleTag: 'Single',
      stageLabel: 'Fulfillment Stage',
      volumeLabel: 'Total Volume',
      valueLabel: 'Total FOB Value',
      avgFobLabel: 'Blended FOB/Ton',
      timelineLabel: 'Target Delivery',
      portLabel: 'Destination Port',
      supplierSplitHeading: (n) => `Supplier Breakdown (${n})`,
      colSupplier: 'Supplier',
      colRegion: 'Region',
      colScore: 'Score',
      colVolume: 'Volume',
      colSubtotal: 'Subtotal',
      completedNote: 'Delivery completed and Escrow funds have been disbursed.',
      escrowReleased: 'Escrow Completed',
    },
    kyb: {
      title: 'Legal Verification (KYB) & Trust Score',
      subtitleAuditor: 'Auditor Mode active: Review and approve supplier compliance documents.',
      subtitleSupplier: 'Upload updated compliance documents to preserve Tier A priority status.',
      trustScoreLabel: 'Trust Score',
      tierLabel: 'Tier A · Export Priority',
      verifiedCountLabel: 'Document Completion',
      docsSummary: (v, t) => `${v} of ${t} documents verified`,
      updatedLabel: 'Updated:',
      expiryLabel: 'Validity:',
      uploadBtn: 'Upload Update',
      approveBtn: 'Approve (Audit)',
      verifiedBadge: 'Verified',
      auditorNotice:
        'As Auditor / Regulator, you may approve documents marked Pending Audit or Needs Update.',
    },
    profile: {
      title: 'Company Profile & Escrow Account',
      subtitle: 'Exporter legal entity details and automated Escrow settlement destination.',
      companySectionTitle: 'Company Identity',
      companyNameLabel: 'Registered Company Name',
      nibLabel: 'Business License (NIB)',
      npwpLabel: 'Corporate Tax ID (NPWP)',
      portLabel: 'Main Loading Port',
      picEmailLabel: 'Export PIC Email',
      escrowSectionTitle: 'Escrow Settlement Account',
      escrowNote: 'Stored locally for transaction simulation.',
      bankNameLabel: 'Bank Name',
      accountNumberLabel: 'Account Number',
      accountHolderLabel: 'Account Holder Name',
      saveBtn: 'Save Changes',
      savedNotice: 'Changes saved.',
    },
  },
};

const zh: TranslationTree = {
  docTitle: 'NusantaraTrade B2B — 印尼国家级认证出口聚合平台',
  nav: {
    ariaLabel: '主导航',
    mobileAriaLabel: '移动端导航',
    home: '首页',
    products: '商品目录',
    kyb: 'KYB 认证供应商',
    rfq: '自动询价 RFQ',
    buyerLogin: '采购商登录',
    partnerLogin: '供应商登录',
    buyerConsole: '采购工作台',
    partnerConsole: '供应商后台',
    logout: '退出',
    openMenu: '打开导航菜单',
    closeMenu: '关闭导航菜单',
    languageLabel: '选择语言',
  },
  hero: {
    searchModeAria: '平台搜索模式',
    tabProducts: '大宗商品',
    tabSuppliers: '认证供应商',
    searchPlaceholderProducts: '搜索商品名称、认证或 HS 编码...',
    searchPlaceholderSuppliers: '搜索产区、装运港或供应商编号...',
    searchAriaProducts: '搜索商品、认证或 HS 编码',
    searchAriaSuppliers: '搜索产区、装运港或供应商编号',
    searchBtn: '搜索',
    popularSearches: '热门搜索：',
    categoriesTitle: '出口分类',
    categoriesAria: '商品分类',
    escrowTitle: '资金托管保护已启用',
    escrowDesc: '货款安全锁定，直至质检 (QC)、PEB 报关单与海运提单验证完成。',
    eyebrow: '印尼国家级认证 B2B 出口聚合平台',
    titlePrefix: '直采',
    titleHighlight: '印尼',
    titleSuffix: '核心优势农产品 · 认证仓库直发',
    subtitle: '实时对比 FOB 报价、查询跨产区现货库存，并通过',
    subtitleSplit: '智能拆单 (split-order)',
    subtitleEscrow: '配合托管支付担保完成大宗采购。',
    ctaCatalog: '浏览出口商品目录',
    ctaRfq: '发起自动 RFQ 询价',
    metrics: {
      suppliersLabel: '认证供应商',
      suppliersNote: '100% 通过 KYB 审核',
      stockLabel: '在库活跃库存',
      stockSynced: '今日实时同步',
      stockLocked: (n) => `已锁定 ${n} 份合约`,
      complianceLabel: '平均合规评分',
      complianceNote: 'Tier A 优先出口标准',
      escrowLabel: '托管担保规模',
      escrowNote: '0% 违约拒付纠纷',
    },
    tonUnit: '吨',
  },
  catalog: {
    eyebrow: '国家级聚合商品库',
    title: '认证出口大宗商品',
    showingCount: (shown, total) => `当前显示 ${shown} / ${total} 项实时同步库存商品。`,
    sortLabel: '排序方式',
    sortRecommended: '综合推荐',
    sortPriceAsc: 'FOB 单价从低到高',
    sortPriceDesc: 'FOB 单价从高到低',
    sortStockDesc: '库存最多',
    sortScoreDesc: '信用分最高',
    categoryFilterAria: '按商品分类筛选',
    filterPrefix: (mode) => (mode === 'suppliers' ? '供应商筛选：' : '商品筛选：'),
    resetFilter: '重置筛选',
    emptyTitle: '未找到匹配商品',
    emptyDesc: '请尝试更换关键词、搜索模式或商品分类。',
    viewDetailAria: (name) => `查看 ${name} 详情`,
    perTonFob: '/ 吨 FOB',
    stockLabel: '库存',
    activeWarehouses: (n) => `${n} 个活跃仓库`,
    moistureLabel: '水分',
    detailCoaBtn: '规格与 COA',
    requestRfqBtn: '发起 RFQ',
    outOfStockBtn: '已售罄',
  },
  detailModal: {
    closeAria: '关闭商品详情',
    hsCode: 'HS 编码',
    coaValid: 'COA 有效期至',
    certifications: '已验证出口资质',
    scoreLabel: '评分',
    gradeLabel: '出口等级',
    moistureLabel: '水分指标',
    packagingLabel: '出口包装',
    leadTimeLabel: '预计交期',
    loadingPortLabel: '主要装运港',
    warehousesHeading: '认证供应商仓库分布',
    colSupplier: '供应商编号',
    colRegion: '产区',
    colStock: '库存',
    colFob: 'FOB/吨',
    matchRfqBtn: '进入 RFQ 智能匹配',
    outOfStockBtn: '库存已全部锁定',
    closeBtn: '关闭',
  },
  kyb: {
    eyebrow: '合规与审计模块',
    title: '供应商 KYB 认证与动态信用评分',
    subtitle: '所有入驻供应商均须通过三阶段严格核验。点击下方卡片查看评分权重详情。',
    groupAria: 'KYB 审核阶段',
    exampleScoreTitle: '优选供应商评分示例',
    tierBadge: 'Tier A — 国家级优先出口等级',
    steps: [
      {
        weightLabel: '步骤 1 • 30%',
        cardTitle: '资质文件数字化',
        cardDescription: '通过 OCR 自动核验营业执照 (NIB)、税号 (NPWP)、出口许可及有效实验室 COA 报告。',
        badge: '阶段 1 · 权重 30%',
        title: '文件与合规性核验详情',
        description: '系统与监管数据库实时比对企业法律资质，确保商品上线前已完成税务合规与出口许可认证。',
        metrics: ['NIB 与 NPWP 在线 OCR 核验', '出口许可与实验室 COA 证书', '历史税务合规记录'],
        scoreLabel: '合法性',
      },
      {
        weightLabel: '步骤 2 • 35%',
        cardTitle: '实地仓库与产能审计',
        cardDescription: '实地查验仓库卫生标准、校准 IoT 称重与库存传感器，核实月度真实产能。',
        badge: '阶段 2 · 权重 35%',
        title: '实地审计与仓库传感器详情',
        description: '独立审核团队核验实际产能并接入实时库存记录，避免虚报货源和交期风险。',
        metrics: ['仓库库存传感器 (IoT) 准确率', '卫生与仓储环境标准', '月度真实产能核验'],
        scoreLabel: '实地审计',
      },
      {
        weightLabel: '步骤 3 • 35%',
        cardTitle: '动态信用评分',
        cardDescription: '基于询价响应速度、准时发货率以及全球采购商历史评价实时动态更新。',
        badge: '阶段 3 · 权重 35%',
        title: '履约表现与动态信用评分详情',
        description: '每笔交易完成后信用分自动刷新，响应迅速且履约准时的供应商将在 RFQ 匹配中获得优先推荐。',
        metrics: ['准时发货率 (On-Time)', 'RFQ 响应速度 (< 4 小时)', '全球采购商质量满意度'],
        scoreLabel: '履约表现',
      },
    ],
  },
  rfq: {
    eyebrow: '智能匹配引擎',
    title: '发起 RFQ 与自动货源匹配',
    subtitlePre: '输入所需商品与采购吨位，系统将自动匹配最优认证库存；若单一仓库不足，将自动启用',
    subtitlePost: '进行联合供货。',
    commodityLabel: '选择商品',
    stockInline: (ton, moq) => `库存: ${ton} 吨 · 起订 ${moq} 吨`,
    volumeLabel: '需求数量 (吨)',
    volumePlaceholder: '例如：45',
    timelineLabel: '目标交期',
    priorityLabel: '匹配优先级',
    priorityAria: '供应商匹配优先级',
    priorityScore: '信用分优先',
    priorityPrice: '价格最低优先',
    portLabel: '目的港 (选填)',
    portPlaceholder: '例如：上海、鹿特丹、杰贝阿里',
    authNotice: '请先登录或注册采购商账户以提交并锁定 RFQ。',
    submitBtn: '开始智能匹配',
    submitAuthBtn: '登录 / 注册并提交 RFQ',
    readyTitle: '等待匹配指令',
    readyDescPre: '请在左侧选择商品和数量（尝试对干肉豆蔻输入 ',
    readyDescHighlight: '45 吨',
    readyDescPost: ' 以体验自动拆单分配）。',
    resultHeading: (name) => `匹配结果：${name}`,
    resultMeta: (vol, timeline, port) => `需求 ${vol} 吨 · 交期 ${timeline} · 目的港 ${port}`,
    statusEmpty: '库存不足',
    statusSplit: '已启用智能拆单',
    statusSingle: '单一供应商匹配',
    scoreLabel: '信用分',
    avgFobLabel: '加权平均 FOB 单价',
    estValueLabel: '预估合同总值',
    shortagePre: (ton) => `当前现货缺口 ${ton} 吨。`,
    shortagePost: ' 可先锁定现有配额，其余部分开放 Tier A 供应商预购。',
    fulfilledPre: (ton) => `100% 采购量 (${ton} 吨) 已由认证现货仓匹配完成。`,
    fulfilledPost: ' 可立即启用托管协议锁定库存。',
    lockBtn: '锁定配额并生成电子合同',
    lockedHeading: (count) => `已锁定的电子合同草案 (${count})`,
    lockedDesc: '商品库库存已按本机记录的锁定量实时扣减。',
    resetBtn: '重置模拟库存',
    colCode: '合同编号',
    colCommodity: '商品名称',
    colScheme: '供货方式',
    colDest: '目的港与交期',
    colVolume: '数量',
    colFob: '预估 FOB',
    splitLabel: (n) => `智能拆单 (${n} 家供应商)`,
    singleLabel: '单一供应商',
  },
  footer: {
    description: '印尼国家级 B2B 出口聚合平台，致力于推进供应链透明化、税务合规与国际标准化农产品出口。',
    navTitle: '平台导航',
    navHome: '首页',
    navCatalog: '实时商品库与库存',
    navKyb: 'KYB 认证与信用分',
    navRfq: 'RFQ 自动匹配引擎',
    complianceTitle: '合规与监管',
    complianceDesc: '全面对接电子出口发票、海关 PEB 校验以及审计级托管支付保护体系。',
    complianceBadge: '通过国家级出口合规标准',
    copyright: '© 2026 NusantaraTrade B2B Indonesia. 保留所有权利。',
    tagline: '构建透明高效的印尼出口生态',
  },
  login: {
    closeAria: '关闭登录窗口',
    buyerLoginTitle: '登录采购商工作台',
    buyerSignupTitle: '注册采购商账户',
    partnerLoginTitle: '供应商与审核员入口',
    partnerSignupTitle: '注册供应商账户',
    buyerSubtitle: '统一管理 RFQ 询价、托管合同与出口单据。',
    partnerSubtitle: '管理现货库存报价或进行 KYB 合规审核。',
    tabAria: '选择登录或注册',
    tabLogin: '登录',
    tabSignup: '注册账号',
    roleLabel: '账号角色',
    companyLabel: '公司名称',
    companyPlaceholderBuyer: '环球香料贸易有限公司',
    companyPlaceholderPartner: 'CV Rempah Nusantara',
    emailLabelBuyer: '采购企业邮箱',
    emailLabelPartner: '供应商企业邮箱',
    emailPlaceholderBuyer: 'buyer@company.com',
    emailPlaceholderPartner: 'name@company.co.id',
    passwordLabel: '密码',
    passwordPlaceholderSignup: '至少 6 位字符',
    submitBuyerLogin: '进入采购商工作台',
    submitBuyerLoginRfq: '登录并继续 RFQ',
    submitBuyerSignup: '注册采购商账户',
    submitBuyerSignupRfq: '注册并继续 RFQ',
    submitPartnerLogin: '进入供应商后台',
    submitPartnerSignup: '注册供应商账户',
    demoBuyerBtn: '一键填充演示采购商账号',
    demoPartnerBtn: '一键填充演示供应商账号',
    googleBtn: '使用 Google 账号继续',
    googleLoading: '正在连接 Google...',
    orDivider: '或使用本地演示模式',
    googleFailed: 'Google 登录失败，请重试。',
    googleUnauthorizedDomain: (domain) =>
      `域名“${domain}”尚未加入 Firebase Authentication 授权域名列表。请在 Firebase Console → Authentication → Settings → Authorized domains 中添加。`,
    googlePopupBlocked: '浏览器拦截了 Google 登录弹窗，请允许弹窗后重试。',
    googlePopupClosed: 'Google 登录弹窗在完成前被关闭。',
    googleProviderDisabled:
      'Firebase Console 中尚未启用 Google 登录方式，请在 Authentication → Sign-in method 中开启。',
    switchToPartnerPrompt: '您是供应商或审核员？',
    switchToPartnerBtn: '切换至供应商登录',
    switchToBuyerPrompt: '需要采购出口商品？',
    switchToBuyerBtn: '切换至采购商登录',
    rfqBannerDefault: '请先登录或注册采购商账户，再发起 RFQ 询价请求。',
    rfqBannerAutoMatch: (name) => `请先登录或注册采购商账户以执行 ${name} 自动匹配。`,
    rfqBannerWithCommodity: (name) => `请先登录或注册采购商账户以发起 ${name} 的 RFQ 询价。`,
    errInvalidEmail: '请输入有效的企业邮箱地址。',
    errShortPassword: '密码长度至少为 6 位。',
    errShortCompany: '公司名称至少为 3 个字符。',
    errEmailExists: '该邮箱已注册，请切换至登录页签。',
    errWrongPassword: '密码与已注册账号不匹配。',
  },
  toasts: {
    commoditySelectedRfq: '已将商品填入 RFQ 询价单。',
    invalidCommodity: '请选择有效商品。',
    requestFailed: '当前请求无法处理。',
    matchingDone: '自动匹配完成。',
    draftCreated: (code) => `已生成合同草案 ${code} 并锁定库存。`,
    contractStageUpdated: (code, stage) => `${code} 已推进至「${stage}」。`,
    sampleLoadedPartner: '已向供应商后台载入 2 笔示例订单。',
    sampleLoadedBuyer: '已向采购商工作台载入 2 份示例合同。',
    favoriteRemoved: '已从收藏中移除。',
    favoriteAdded: '已加入收藏清单。',
    slotUpdated: (id) => `仓库 #${id} 库存与价格已更新。`,
    slotAdded: (id) => `新仓库批次 #${id} 已添加至目录。`,
    kybUploaded: '文件已更新（模拟）并进入待审核队列。',
    kybVerified: 'KYB 文件已审核通过。',
    profileSaved: '企业资料与托管银行账户已保存。',
    simulationsReset: '模拟库存已恢复至初始状态。',
    loggedInRfqReady: '登录成功，您的 RFQ 匹配结果已就绪。',
    loggedInRfqContinue: '登录成功，请继续提交您的 RFQ。',
    welcomeBuyer: '欢迎进入采购商工作台。',
    welcomePartner: '欢迎进入供应商后台。',
    buyerCreated: (company) => `${company} 采购账户创建成功。`,
    partnerCreated: (company) => `${company} 供应商账户创建成功。`,
    loggedOut: '您已安全退出当前账户。',
  },
  buyer: {
    consoleName: '采购商工作台',
    menuAria: '采购商工作台菜单',
    closeDrawerAria: '关闭侧边栏',
    openDrawerAria: '打开工作台菜单',
    backToStorefront: '返回公开商品库',
    publicCatalogBtn: '公开商品库',
    newRfqShortBtn: '+ 新建 RFQ',
    logoutAria: '退出采购商工作台',
    tabs: {
      overview: '概览',
      catalog: '采购目录',
      rfq: 'RFQ 询价',
      contracts: '合同与托管',
      documents: '出口单据',
      favorites: '我的收藏',
    },
    overview: {
      eyebrow: '国际采购工作区 · 模拟账户',
      greeting: (name) => `欢迎回来，${name}`,
      subtitle: '一站式管理大宗出口采购、跟踪智能拆单进度与核验出口单证。',
      viewCatalogBtn: '浏览目录',
      newRfqBtn: '新建 RFQ',
      activeContracts: '进行中合同',
      awaitingEscrow: (n) => `${n} 份待托管入金`,
      escrowProtected: '托管保护金额',
      escrowStagesNote: '托管 · 质检 · 运输',
      totalVolume: '累计签约吨位',
      totalTransactions: (n) => `共 ${n} 笔交易`,
      favoriteCount: '收藏商品',
      openSavedBtn: '查看收藏清单',
      pipelineTitle: '出口采购流程看板',
      pipelineSubtitle: '当前各履约阶段的合同分布情况。',
      manageAllBtn: '管理全部合同 →',
      recentTitle: '最新合同与交易',
      recentCount: (shown, total) => `${shown} / ${total}`,
      emptyTitle: '暂无进行中合同',
      emptyDesc: '发起首笔 RFQ 以锁定认证仓库库存，或载入 2 份示例合同体验完整跟踪流程。',
      createFirstRfqBtn: '发起首笔 RFQ',
      loadSamplesBtn: '载入 2 份示例合同',
      colContract: '合同编号',
      colCommodity: '商品',
      colStage: '阶段',
      colVolume: '吨位',
      colFob: 'FOB 金额',
      sampleTag: '示例',
      pctDone: (pct) => `已完成 ${pct}%`,
      focusTitle: '待办重点',
      focusSubtitle: '保障按期发运的关键事项。',
      pendingDrafts: (n) => `${n} 份草案待存入托管资金`,
      noPendingDrafts: '暂无待处理草案',
      pendingDraftsDesc: '存入模拟托管资金以通知供应商启动质检。',
      docVaultTitle: '出口单据保险箱',
      docVaultDesc: '形式发票、COA、PEB、原产地证与提单随流程自动解锁。',
      checkDocsBtn: '查看单据 →',
      tierAGuarantee: 'Tier A 认证供应商保障',
      tierADesc: '目录内全部价格与库存均来自通过 KYB 审计的供应商。',
      completedCount: (n) => `已完成 ${n} 批海运交付`,
      completedDesc: '款项已结算并归档全部单据。',
      quickOrderTitle: '精选商品快捷询价',
      quickOrderSubtitle: '一键进入 RFQ 计算配额与预估 FOB 总值。',
      allCommoditiesBtn: (n) => `全部商品 (${n}) →`,
      stockLabel: '库存',
      requestRfqBtn: '发起 RFQ',
    },
    catalog: {
      title: '出口商品采购目录',
      subtitle: '现货库存与 FOB 报价与供应商仓库实时同步。',
      searchPlaceholder: '搜索商品名、HS 编码、认证或等级...',
      searchAria: '在采购目录中搜索',
      sortAria: '排序商品',
      sortRecommended: '综合推荐',
      sortPriceAsc: 'FOB 价格从低到高',
      sortPriceDesc: 'FOB 价格从高到低',
      sortStockDesc: '库存最多',
      sortScoreDesc: '信用分最高',
      categoryFilterAria: '筛选分类',
      emptyTitle: '无匹配商品',
      emptyDesc: '请调整搜索关键词或切换其他分类。',
      resetBtn: '重置筛选',
      favoriteAddAria: (name) => `收藏 ${name}`,
      favoriteRemoveAria: (name) => `取消收藏 ${name}`,
      perTonFob: '/ 吨 FOB',
      stockLabel: '库存',
      detailBtn: '详情',
      requestRfqBtn: '发起 RFQ',
      outOfStockBtn: '缺货',
    },
    rfq: {
      title: '发起 RFQ 询价单',
      subtitle: '自动测算跨仓联合配额，并一键锁定为电子合同。',
      commodityLabel: '出口商品',
      stockInline: (ton, moq) => `库存 ${ton} 吨 · 起订 ${moq} 吨`,
      volumeLabel: '采购数量 (吨)',
      timelineLabel: '目标交期',
      priorityLabel: '匹配优先级',
      priorityScore: '信用分优先',
      priorityPrice: '价格最低优先',
      portLabel: '目的港 (选填)',
      portPlaceholder: '例如：上海、鹿特丹、杰贝阿里',
      submitBtn: '测算自动配额',
      readyTitle: '等待输入询价参数',
      readyDesc: '选择商品与吨位后点击测算，即可查看供应商分配方案。',
      resultHeading: (name) => `推荐配额方案：${name}`,
      resultMeta: (vol, timeline, port) => `需求 ${vol} 吨 · ${timeline} · 目的港 ${port}`,
      statusEmpty: '库存不足',
      statusSplit: '智能拆单',
      statusSingle: '单一供应商',
      scoreLabel: '评分',
      avgFobLabel: '加权 FOB 均价',
      estValueLabel: '预估合同金额',
      shortageText: (ton) => `现货尚缺 ${ton} 吨，但现有配额仍可先锁定。`,
      fulfilledText: (ton) => `100% 数量 (${ton} 吨) 可直接通过托管协议锁定。`,
      lockBtn: '锁定配额并跟踪合同',
      cancelNote: '锁定后目录库存将立即同步扣减。',
    },
    contracts: {
      title: '合同与托管进度',
      subtitle: '实时跟踪合同草案、托管入金、质检 (QC) 与海运状态。',
      loadSamplesBtn: '载入 2 份示例',
      resetBtn: '重置模拟',
      newRfqBtn: '新建 RFQ',
      emptyTitle: '暂无已锁定合同',
      emptyDesc: '发起 RFQ 或载入 2 份示例合同以体验履约跟踪。',
      listHeading: (n) => `合同列表 (${n})`,
      sampleTag: '示例',
      splitShort: (n) => `拆单 (${n})`,
      singleShort: '单家',
      stageLabel: '当前阶段',
      progressLabel: '进度',
      estValueLabel: '预估 FOB 总值',
      totalVolumeLabel: '总吨位',
      avgFobLabel: '加权 FOB/吨',
      timelineLabel: '目标交期',
      portLabel: '目的港',
      allocationHeading: (n) => `供应商配额明细 (${n})`,
      colSupplier: '供应商',
      colRegion: '产区',
      colScore: '信用分',
      colVolume: '吨位',
      colSubtotal: '小计',
      openDocsBtn: '查看出口单据',
      completedNote: '合同已完成，托管资金已结算至供应商。',
    },
    documents: {
      title: '出口单据保险箱',
      subtitle: '按合同自动归档形式发票、托管回执、COA、PEB/原产地证与提单。',
      contractLabel: '选择合同',
      allHint: '请选择一份合同查看单据清单。',
      emptyTitle: '暂无合同单据',
      emptyDesc: '锁定合同后系统将自动生成对应出口单据。',
      createRfqBtn: '发起首笔 RFQ',
      loadSamplesBtn: '载入 2 份示例合同',
      readySummary: (ready, total) => `${ready} / ${total} 份单据可下载`,
      colDoc: '单据名称',
      colNumber: '参考编号',
      colStage: '解锁阶段',
      colStatus: '状态',
      colAction: '操作',
      downloadBtn: '下载摘要',
      downloadedMsg: (name) => `已准备「${name}」摘要。`,
      docPrefix: {
        proforma: { name: '形式发票 (PI)', desc: 'FOB 报价及供应商配额清单' },
        escrow: { name: '托管锁定回执', desc: '资金安全托管确认函' },
        coa: { name: '质量检验报告 (COA)', desc: '水分及出口分级实验室检测' },
        peb: { name: 'PEB 报关单与原产地证', desc: '出口申报与原产地证明' },
        bl: { name: '海运提单 (B/L)', desc: '装船运输凭证' },
      },
    },
    favorites: {
      title: '我的收藏商品',
      subtitle: '快速访问常用大宗商品以便重复询价。',
      emptyTitle: '收藏夹为空',
      emptyDesc: '可在采购目录中点击收藏图标保存常用商品。',
      browseBtn: '前往采购目录',
      removeBtn: '移除',
      stockLabel: '库存',
      perTonFob: '/ 吨 FOB',
      requestRfqBtn: '发起 RFQ',
    },
  },
  partner: {
    consoleName: '供应商后台',
    menuAria: '供应商后台菜单',
    closeDrawerAria: '关闭侧边栏',
    openDrawerAria: '打开供应商后台菜单',
    backToStorefront: '返回公开商品库',
    publicCatalogBtn: '公开商品库',
    addStockShortBtn: '新增库存',
    logoutAria: '退出供应商后台',
    tabs: {
      overview: '概览',
      inventory: '商品与库存',
      orders: '待处理订单',
      kyb: 'KYB 认证',
      profile: '企业与托管',
    },
    overview: {
      eyebrow: (role) => `${role}工作区 · 模拟数据`,
      title: (name) => `${name} 管理总览`,
      subtitleAuditor: '一站式监管全国认证库存、活跃订单并审批供应商 KYB 合规文件。',
      subtitleSupplier: '实时更新仓库现货与 FOB 报价，协同履约拆单订单并保持 KYB 评级。',
      manageStockBtn: '管理库存',
      viewOrdersBtn: '查看订单',
      verifyKybBtn: '审核 KYB',
      totalStockLabel: '总活跃库存',
      warehouseSlotsNote: (n) => `${n} 个在册仓库`,
      activeOrdersLabel: '进行中订单',
      incomingOrdersNote: (n) => `共 ${n} 份合同`,
      grossValueLabel: '订单总金额',
      splitOrdersNote: '包含联合拆单订单',
      trustScoreLabel: 'KYB 信用评分',
      kybVerifiedNote: (v, t) => `${v}/${t} 份文件已认证`,
      pipelineTitle: '订单履约阶段分布',
      pipelineSubtitle: '等待供应商处理的各阶段订单概览。',
      allOrdersBtn: '全部订单 →',
      recentTitle: '最新订单与配额',
      emptyTitle: '暂无新订单',
      emptyDesc: '采购商锁定的订单将自动显示于此，也可载入 2 笔示例订单进行测试。',
      loadSamplesBtn: '载入 2 笔示例订单',
      colContract: '合同号',
      colCommodity: '商品',
      colStage: '阶段',
      colVolume: '吨位',
      colValue: 'FOB 金额',
      sampleTag: '示例',
      readinessTitle: '运营就绪状态',
      readinessSubtitle: '每日仓库与合规重点提示。',
      stockHealthy: (n) => `${n} 个仓库库存充足`,
      stockLowWarning: (n) => `${n} 个仓库库存偏低 (≤ 20 吨)`,
      stockLowDesc: '及时补充库存以保持 RFQ 自动匹配优先级。',
      checkStockBtn: '查看仓库库存 →',
      kybChecklistTitle: 'KYB 合规状态',
      kybAllVerified: '全部 KYB 资质文件均已通过认证。',
      kybPendingNote: (n) => `${n} 份文件待审核或更新。`,
      openKybBtn: '打开 KYB 文件 →',
      escrowTitle: '托管资金自动结算',
      escrowDesc: '采购商确认收货后，托管资金将自动划转至已绑定银行账户。',
    },
    inventory: {
      title: '商品与仓库库存管理',
      subtitle: '任何库存或 FOB 单价调整都将实时同步至公开商品库与采购商工作台。',
      addBatchBtn: '新增仓库批次',
      searchPlaceholder: '搜索商品、仓库编号或产区...',
      categoryFilterAria: '筛选分类',
      auditorNotice: '审核员模式：可查看全部仓库库存，库存编辑仅限供应商角色操作。',
      warehouseCount: (n) => `${n} 个仓库`,
      totalStock: (ton) => `${ton} 吨`,
      lowestFob: (price) => `FOB ${price}/吨起`,
      colSupplier: '仓库编号',
      colRegion: '产区',
      colScore: '信用分',
      colStock: '库存 (吨)',
      colFob: 'FOB 单价 (USD)',
      colStatus: '状态',
      colAction: '操作',
      statusLow: '偏低',
      statusReady: '现货充足',
      statusEmpty: '缺货',
      editBtn: '编辑',
      saveBtn: '保存',
      cancelBtn: '取消',
      stockUnit: '吨',
      addModalTitle: '新增仓库批次',
      addModalSubtitle: '新增仓库将立即参与 RFQ 智能匹配。',
      commodityLabel: '选择商品',
      regionLabel: '产区名称',
      regionPlaceholder: '例如：北苏拉威西中心仓',
      capacityLabel: '可用库存 (吨)',
      priceLabel: 'FOB 单价 (USD/吨)',
      addSubmitBtn: '添加至商品库',
    },
    orders: {
      title: '待处理订单与履约',
      subtitle: '查看智能拆单分配，确认质检准备就绪并推进海运发货状态。',
      loadSamplesBtn: '载入 2 笔示例订单',
      emptyTitle: '暂无待处理订单',
      emptyDesc: '载入 2 笔示例订单或等待采购商锁定 RFQ。',
      listHeading: (n) => `订单队列 (${n})`,
      sampleTag: '示例',
      splitTag: (n) => `拆单 (${n})`,
      singleTag: '单家',
      stageLabel: '当前履约阶段',
      volumeLabel: '总吨位',
      valueLabel: 'FOB 总值',
      avgFobLabel: '均价 FOB/吨',
      timelineLabel: '目标交期',
      portLabel: '目的港',
      supplierSplitHeading: (n) => `供应商分工明细 (${n})`,
      colSupplier: '供应商',
      colRegion: '产区',
      colScore: '信用分',
      colVolume: '吨位',
      colSubtotal: '小计',
      completedNote: '交付已完成，托管资金已结算。',
      escrowReleased: '已结算',
    },
    kyb: {
      title: 'KYB 资质认证与信用评分',
      subtitleAuditor: '审核员模式已启用：请审阅并核准供应商合规文件。',
      subtitleSupplier: '及时更新企业合规文件以保持 Tier A 优先出口评级。',
      trustScoreLabel: '信用评分',
      tierLabel: 'Tier A · 优先出口',
      verifiedCountLabel: '文件完成度',
      docsSummary: (v, t) => `已认证 ${v} / ${t} 份文件`,
      updatedLabel: '更新时间：',
      expiryLabel: '有效期：',
      uploadBtn: '上传更新',
      approveBtn: '审核通过',
      verifiedBadge: '已认证',
      auditorNotice: '作为审核员 / 监管机构，您可批准「待审核」或「待更新」状态的文件。',
    },
    profile: {
      title: '企业资料与托管收款账户',
      subtitle: '配置出口主体信息及托管资金自动结算银行账户。',
      companySectionTitle: '企业基本信息',
      companyNameLabel: '企业法定名称',
      nibLabel: '营业执照编号 (NIB)',
      npwpLabel: '企业税号 (NPWP)',
      portLabel: '主要装运港',
      picEmailLabel: '出口负责人邮箱',
      escrowSectionTitle: '托管结算银行账户',
      escrowNote: '信息仅保存在本地用于交易演示。',
      bankNameLabel: '开户银行',
      accountNumberLabel: '银行账号',
      accountHolderLabel: '账户名称',
      saveBtn: '保存更改',
      savedNotice: '更改已保存。',
    },
  },
};

export const TRANSLATIONS: Record<AppLocale, TranslationTree> = { id, en, zh };
