// ================= STATE & SEED DATA =================
const SERVICES = [
  { id: 'SRV-01', category: 'Konsultasi Akademik', name: 'Konsultasi Kerangka & Topik', desc: 'Diskusi terstruktur menentukan rumusan masalah, alur pembahasan, dan referensi awal.', unit: 'per sesi (60 mnt)', basePrice: 75000, duration: '1 Hari', active: true },
  { id: 'SRV-02', category: 'Penyuntingan Dokumen', name: 'Penyuntingan & Parafrase Etis', desc: 'Perbaikan struktur kalimat, koherensi paragraf, serta kejelasan alur argumen.', unit: 'per halaman', basePrice: 12000, duration: '1–2 Hari', active: true },
  { id: 'SRV-03', category: 'Pemeriksaan Bahasa dan Tata Tulis', name: 'Proofreading PUEBI / EYD V', desc: 'Pemeriksaan ejaan, tanda baca, diksi baku, dan konsistensi gaya selingkung.', unit: 'per halaman', basePrice: 8000, duration: '1–2 Hari', active: true },
  { id: 'SRV-04', category: 'Pemformatan Makalah/Laporan', name: 'Pemformatan Margin, Daftar Isi & Sitasi', desc: 'Penyesuaian template kampus, penomoran otomatis, dan daftar pustaka APA/IEEE.', unit: 'per dokumen', basePrice: 50000, duration: '1 Hari', active: true },
  { id: 'SRV-05', category: 'Desain Presentasi', name: 'Desain Slide Presentasi Akademik', desc: 'Visualisasi materi sidang, seminar, atau presentasi kelas yang rapi dan mudah dibaca.', unit: 'per slide', basePrice: 10000, duration: '1–2 Hari', active: true },
  { id: 'SRV-06', category: 'Abstrak dan Terjemahan', name: 'Terjemahan & Proofread Abstrak ID–EN', desc: 'Penerjemahan abstrak akademik Bahasa Indonesia ke Bahasa Inggris secara akurat.', unit: 'per abstrak', basePrice: 45000, duration: '1 Hari', active: true },
  { id: 'SRV-07', category: 'Bimbingan Penelitian', name: 'Pendampingan Metodologi & Olah Data', desc: 'Bimbingan pemahaman metode penelitian, penyusunan instrumen, dan interpretasi hasil.', unit: 'per sesi', basePrice: 120000, duration: '2–3 Hari', active: true },
  { id: 'SRV-08', category: 'Desain Grafis Akademik', name: 'Desain Poster Ilmiah & Infografis', desc: 'Pembuatan poster seminar, bagan alur, atau ringkasan visual hasil studi.', unit: 'per desain', basePrice: 85000, duration: '2 Hari', active: true }
];

const ORDERS = [
  {
    orderId: 'KA-9X4M2P',
    customerName: 'Nadia Putri',
    whatsapp: '081234564321',
    email: 'nadia.putri@contoh.id',
    serviceId: 'SRV-05',
    serviceName: 'Desain Slide Presentasi Akademik',
    quantity: 12,
    title: 'Slide Seminar Proposal Manajemen Rantai Pasok',
    level: 'S1',
    description: 'Merapikan 12 slide presentasi seminar proposal agar lebih visual dengan ikon dan grafik ringkas.',
    instructions: 'Gunakan warna biru formal, font mudah dibaca dari jauh.',
    deadline: '2026-12-10T17:00',
    createdAt: '2026-12-06T10:15',
    orderStatus: 'Dalam Pengerjaan',
    paymentStatus: 'Lunas',
    estimatedTotal: 120000,
    finalTotal: 120000,
    fileName: 'Draft_Sempro_Nadia.pptx (2.4 MB)',
    customerNote: 'Draft struktur slide sudah disetujui, sedang tahap finalisasi grafik.',
    internalNote: 'Prioritas deadline 10 Des sore.',
    timeline: [
      { time: '2026-12-06 10:15', status: 'Menunggu Verifikasi', note: 'Pesanan diterima oleh sistem.' },
      { time: '2026-12-06 11:30', status: 'Diterima', note: 'Admin menyetujui ruang lingkup & menerbitkan invoice.' },
      { time: '2026-12-06 14:10', status: 'Dalam Pengerjaan', note: 'Pembayaran Lunas terverifikasi, pengerjaan dimulai.' }
    ]
  },
  {
    orderId: 'KA-7B2N8Q',
    customerName: 'Rizky Pratama',
    whatsapp: '085678908890',
    email: '',
    serviceId: 'SRV-04',
    serviceName: 'Pemformatan Makalah/Laporan',
    quantity: 1,
    title: 'Pemformatan Skripsi Bab 1–3 Template Kampus',
    level: 'S1',
    description: 'Penyesuaian margin 4-4-3-3, daftar isi otomatis, daftar tabel, dan sitasi Mendeley APA 7.',
    instructions: 'Pastikan halaman romawi dan angka arab terpisah.',
    deadline: '2026-12-09T12:00',
    createdAt: '2026-12-07T08:40',
    orderStatus: 'Menunggu Verifikasi',
    paymentStatus: 'Belum Ditagihkan',
    estimatedTotal: 50000,
    finalTotal: 0,
    fileName: 'Skripsi_Bab1_3_Rizky.docx (1.8 MB)',
    customerNote: 'Pesanan baru masuk, menunggu peninjauan kelayakan oleh admin.',
    internalNote: 'Perlu cek jumlah halaman di dokumen terlebih dahulu.',
    timeline: [
      { time: '2026-12-07 08:40', status: 'Menunggu Verifikasi', note: 'Permintaan pesanan dikirim pelanggan.' }
    ]
  },
  {
    orderId: 'KA-4K8P1L',
    customerName: 'Siti Rahmawati',
    whatsapp: '081398761122',
    email: 'siti.r@contoh.id',
    serviceId: 'SRV-03',
    serviceName: 'Proofreading PUEBI / EYD V',
    quantity: 15,
    title: 'Proofreading Artikel Jurnal Pendidikan',
    level: 'S2',
    description: 'Pemeriksaan ejaan EYD V dan konsistensi sitasi pada naskah 15 halaman.',
    instructions: 'Gunakan track changes di Microsoft Word.',
    deadline: '2026-12-08T20:00',
    createdAt: '2026-12-05T15:20',
    orderStatus: 'Menunggu Review',
    paymentStatus: 'DP Diterima',
    estimatedTotal: 120000,
    finalTotal: 120000,
    fileName: 'Naskah_Jurnal_Siti.docx (940 KB)',
    customerNote: 'Hasil proofreading sedang diperiksa ulang oleh tim sebelum dikirim.',
    internalNote: 'DP 60.000 sudah masuk, sisa 60.000 saat selesai.',
    timeline: [
      { time: '2026-12-05 15:20', status: 'Menunggu Verifikasi', note: 'Pesanan masuk.' },
      { time: '2026-12-05 16:00', status: 'Diterima', note: 'Invoice diterbitkan.' },
      { time: '2026-12-06 09:00', status: 'Dalam Pengerjaan', note: 'DP terverifikasi.' },
      { time: '2026-12-07 13:00', status: 'Menunggu Review', note: 'Proses proofreading selesai, tahap QC.' }
    ]
  },
  {
    orderId: 'KA-3M5T9W',
    customerName: 'Bagus Santoso',
    whatsapp: '082145675544',
    email: 'bagus.s@contoh.id',
    serviceId: 'SRV-06',
    serviceName: 'Abstrak dan Terjemahan',
    quantity: 1,
    title: 'Terjemahan Abstrak Penelitian Teknik Sipil',
    level: 'S1',
    description: 'Terjemahan abstrak 250 kata dari Bahasa Indonesia ke Bahasa Inggris akademik.',
    instructions: 'Pertahankan istilah teknis beton bertulang.',
    deadline: '2026-12-05T18:00',
    createdAt: '2026-12-04T09:10',
    orderStatus: 'Selesai',
    paymentStatus: 'Lunas',
    estimatedTotal: 45000,
    finalTotal: 45000,
    fileName: 'Abstrak_Bagus.docx (310 KB)',
    customerNote: 'Dokumen final telah diserahkan. Terima kasih telah menggunakan KerjainAja.',
    internalNote: 'Selesai tepat waktu.',
    timeline: [
      { time: '2026-12-04 09:10', status: 'Menunggu Verifikasi', note: 'Pesanan masuk.' },
      { time: '2026-12-04 10:00', status: 'Dalam Pengerjaan', note: 'Pembayaran lunas.' },
      { time: '2026-12-05 11:30', status: 'Selesai', note: 'Hasil final dikirim.' }
    ]
  }
];

const INVOICES = [
  { invoiceId: 'INV-2026-001', orderId: 'KA-9X4M2P', customerName: 'Nadia Putri', issuedAt: '2026-12-06', dueAt: '2026-12-07', subtotal: 120000, discount: 0, total: 120000, paidAmount: 120000, status: 'Lunas' },
  { invoiceId: 'INV-2026-002', orderId: 'KA-4K8P1L', customerName: 'Siti Rahmawati', issuedAt: '2026-12-05', dueAt: '2026-12-08', subtotal: 120000, discount: 0, total: 120000, paidAmount: 60000, status: 'Terbit' },
  { invoiceId: 'INV-2026-003', orderId: 'KA-3M5T9W', customerName: 'Bagus Santoso', issuedAt: '2026-12-04', dueAt: '2026-12-05', subtotal: 45000, discount: 0, total: 45000, paidAmount: 45000, status: 'Lunas' }
];

const ACTIVITY_LOGS = [
  { time: '2026-12-07 13:00', actor: 'Admin', action: 'Ubah Status Pesanan', target: 'KA-4K8P1L', detail: 'Dalam Pengerjaan -> Menunggu Review' },
  { time: '2026-12-06 14:10', actor: 'Admin', action: 'Verifikasi Pembayaran', target: 'INV-2026-001', detail: 'Pembayaran Rp 120.000 terverifikasi (Lunas)' },
  { time: '2026-12-05 11:30', actor: 'Admin', action: 'Selesaikan Pesanan', target: 'KA-3M5T9W', detail: 'Menunggu Review -> Selesai' }
];

const FAQS = [
  { q: 'Apakah KerjainAja melayani pengerjaan tugas penuh atau plagiarisme?', a: 'Tidak. KerjainAja berkomitmen sebagai layanan pendampingan akademik yang etis: konsultasi, bimbingan, penyuntingan, pemeriksaan bahasa, pemformatan, dan desain presentasi. Kami tidak melayani pemalsuan data atau pelanggaran integritas akademik.' },
  { q: 'Bagaimana cara mengetahui harga pasti pesanan saya?', a: 'Harga di halaman Daftar Harga adalah estimasi awal. Setelah Anda mengirim formulir pemesanan, admin akan meninjau kompleksitas, jumlah halaman/slide, dan deadline sebelum menerbitkan invoice resmi.' },
  { q: 'Apakah dokumen yang saya unggah aman?', a: 'Ya. Dokumen disimpan dengan akses terbatas khusus admin yang menangani pesanan Anda dan tidak pernah dibagikan kepada pihak luar.' },
  { q: 'Bagaimana cara memantau progres pesanan saya?', a: 'Gunakan Kode Pesanan unik yang muncul setelah Anda mengirim formulir, lalu masukkan bersama 4 digit terakhir nomor WhatsApp di halaman Cek Status.' }
];

// App Runtime State
let currentCustomerView = 'home';
let currentAdminView = 'dashboard';
let isAdminLoggedIn = false;
let selectedPriceCategory = 'Semua';
let orderStep = 1;
let orderSubmitted = false;
function createEmptyOrderDraft() {
  return {
    items: [{ serviceId: SERVICES[0].id, quantity: 1 }],
    name: '',
    whatsapp: '',
    email: '',
    consent: false,
    title: '',
    level: 'S1',
    description: '',
    instructions: '',
    deadline: '',
    fileName: ''
  };
}
let orderDraft = createEmptyOrderDraft();
let chartInstances = {};

// ================= LOADING & SESSION =================
let adminPollTimer = null;

function showLoading(text = 'Memproses data...') {
  let el = document.getElementById('global-loading-overlay');
  if (!el) {
    el = document.createElement('div');
    el.id = 'global-loading-overlay';
    el.className = 'fixed inset-0 z-[120] bg-navy/40 backdrop-blur-xs flex items-center justify-center p-4';
    el.innerHTML = `
      <div class="bg-white rounded-[14px] border border-borderbrand shadow-xl px-6 py-5 flex items-center gap-3.5 max-w-xs w-full">
        <div class="w-6 h-6 border-4 border-cyanbrand border-t-transparent rounded-full animate-spin shrink-0"></div>
        <span id="global-loading-text" class="text-sm font-semibold text-navy"></span>
      </div>
    `;
    document.body.appendChild(el);
  }
  document.getElementById('global-loading-text').textContent = text;
  el.classList.remove('hidden');
}

function hideLoading() {
  const el = document.getElementById('global-loading-overlay');
  if (el) el.classList.add('hidden');
}

function saveAdminSession(token) {
  try {
    const exp = Date.now() + 3600 * 1000;
    localStorage.setItem('kerjainaja_admin_session', JSON.stringify({ token: token || 'demo', expiresAt: exp }));
    sessionStorage.setItem('kerjainaja_admin_token', token || '');
  } catch (e) {}
}

function getValidAdminSession() {
  try {
    const raw = localStorage.getItem('kerjainaja_admin_session');
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || Date.now() > Number(parsed.expiresAt || 0)) {
      localStorage.removeItem('kerjainaja_admin_session');
      sessionStorage.removeItem('kerjainaja_admin_token');
      return null;
    }
    parsed.expiresAt = Date.now() + 3600 * 1000;
    localStorage.setItem('kerjainaja_admin_session', JSON.stringify(parsed));
    return parsed;
  } catch (e) {
    return null;
  }
}

function clearAdminSession() {
  try {
    localStorage.removeItem('kerjainaja_admin_session');
    sessionStorage.removeItem('kerjainaja_admin_token');
  } catch (e) {}
}

function parseServiceItems(serviceNameStr) {
  const parts = String(serviceNameStr || '').split(',').map(x => x.trim()).filter(Boolean);
  return parts.map(part => {
    const m = part.match(/^(.*?)\s*\((\d+)x(?:\s*@(\d+))?\)$/i);
    const rawName = m ? m[1].trim() : part;
    const qty = m ? Number(m[2]) : 1;
    const customTotal = m && m[3] ? Number(m[3]) : null;
    const srv = SERVICES.find(s => s.name.toLowerCase() === rawName.toLowerCase());
    const estItemTotal = srv ? qty * srv.basePrice : 0;
    return {
      name: rawName,
      qty: qty,
      unitPrice: srv ? srv.basePrice : 0,
      itemTotal: customTotal !== null ? customTotal : estItemTotal
    };
  });
}

function renderServiceBreakdownList(serviceNameStr) {
  const items = parseServiceItems(serviceNameStr);
  if (!items.length) return '<p class="text-xs text-slatebrand">-</p>';
  return '<ul class="space-y-1.5 text-xs">' + items.map(it => {
    const priceInfo = it.itemTotal > 0 ? `${it.qty}x &rarr; <strong>${formatIDR(it.itemTotal)}</strong>` : `${it.qty}x`;
    return `<li class="flex justify-between gap-2 border-b border-borderbrand/50 pb-1 last:border-0 last:pb-0"><span class="text-navy font-medium">${it.name}</span><span class="text-slatebrand shrink-0">${priceInfo}</span></li>`;
  }).join('') + '</ul>';
}

// ================= HELPERS =================
function getOrderPriorityInfo(deadlineStr) {
  if (!deadlineStr) return { code: 'reguler', label: 'Reguler (≥ 24 Jam)', rate: 0 };
  const diffHours = (new Date(deadlineStr).getTime() - Date.now()) / 3600000;
  if (isNaN(diffHours)) return { code: 'reguler', label: 'Reguler (≥ 24 Jam)', rate: 0 };
  if (diffHours < 12) return { code: 'kilat', label: 'Kilat (< 12 Jam) +50%', rate: 0.5 };
  if (diffHours < 24) return { code: 'express', label: 'Express (< 24 Jam) +25%', rate: 0.25 };
  return { code: 'reguler', label: 'Reguler (≥ 24 Jam)', rate: 0 };
}

function updateDeadlinePriorityPreview(val) {
  orderDraft.deadline = val;
  const info = getOrderPriorityInfo(val);
  const box = document.getElementById('ord-priority-badge');
  if (!box) return;
  if (info.code === 'kilat') {
    box.className = 'rounded-[10px] p-3.5 border border-red-200 bg-red-50 text-xs text-red-800 flex items-center justify-between gap-2';
    box.innerHTML = '<span><strong>Mode Kilat (&lt; 12 Jam):</strong> Pengerjaan prioritas mendesak.</span><span class="px-2.5 py-1 rounded-full bg-navy text-white font-bold shrink-0">+50%</span>';
  } else if (info.code === 'express') {
    box.className = 'rounded-[10px] p-3.5 border border-amber-200 bg-amber-50 text-xs text-amber-800 flex items-center justify-between gap-2';
    box.innerHTML = '<span><strong>Mode Express (&lt; 24 Jam):</strong> Pengerjaan prioritas cepat.</span><span class="px-2.5 py-1 rounded-full bg-cyanbrand text-white font-bold shrink-0">+25%</span>';
  } else {
    box.className = 'rounded-[10px] p-3.5 border border-borderbrand bg-surface text-xs text-navy flex items-center justify-between gap-2';
    box.innerHTML = '<span><strong>Mode Reguler (&ge; 24 Jam):</strong> Tarif normal tanpa biaya prioritas.</span><span class="px-2.5 py-1 rounded-full bg-white border border-borderbrand font-semibold shrink-0">+0%</span>';
  }
}

function formatIDR(num) {
  return 'Rp ' + Number(num || 0).toLocaleString('id-ID');
}

function showToast(message, type = 'info') {
  const container = document.getElementById('toast-container');
  const colors = {
    success: 'bg-green-600 text-white',
    error: 'bg-red-600 text-white',
    warning: 'bg-amber-600 text-white',
    info: 'bg-navy text-white'
  };
  const el = document.createElement('div');
  el.className = `pointer-events-auto px-4 py-3 rounded-[10px] shadow-lg text-xs sm:text-sm font-medium flex items-center justify-between gap-3 fade-in ${colors[type] || colors.info}`;
  el.innerHTML = `<span>${message}</span><button type="button" onclick="this.parentElement.remove()" class="opacity-80 hover:opacity-100">&times;</button>`;
  container.appendChild(el);
  setTimeout(() => { if (el.parentElement) el.remove(); }, 4000);
}

function getStatusBadge(status) {
  const map = {
    'Menunggu Verifikasi': { bg: 'bg-amber-50 text-amber-700 border-amber-200', icon: 'clock' },
    'Menunggu Klarifikasi': { bg: 'bg-amber-50 text-amber-700 border-amber-200', icon: 'help-circle' },
    'Diterima': { bg: 'bg-sky-50 text-sky-700 border-sky-200', icon: 'check-circle' },
    'Dalam Pengerjaan': { bg: 'bg-cyanbrand-light text-navy border-cyanbrand/30', icon: 'loader' },
    'Menunggu Review': { bg: 'bg-indigo-50 text-indigo-700 border-indigo-200', icon: 'eye' },
    'Menunggu Revisi': { bg: 'bg-orange-50 text-orange-700 border-orange-200', icon: 'refresh-cw' },
    'Selesai': { bg: 'bg-green-50 text-green-700 border-green-200', icon: 'check-circle-2' },
    'Ditolak': { bg: 'bg-red-50 text-red-700 border-red-200', icon: 'x-circle' },
    'Dibatalkan': { bg: 'bg-slate-100 text-slate-600 border-slate-200', icon: 'ban' }
  };
  const cfg = map[status] || { bg: 'bg-slate-100 text-slate-700 border-slate-200', icon: 'circle' };
  return `<span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border ${cfg.bg}"><i data-lucide="${cfg.icon}" class="w-3.5 h-3.5"></i>${status}</span>`;
}

function getPaymentBadge(status) {
  const map = {
    'Lunas': 'bg-green-50 text-green-700 border-green-200',
    'DP Diterima': 'bg-sky-50 text-sky-700 border-sky-200',
    'Menunggu Pembayaran': 'bg-amber-50 text-amber-700 border-amber-200',
    'Belum Ditagihkan': 'bg-slate-100 text-slate-600 border-slate-200',
    'Dibatalkan': 'bg-red-50 text-red-700 border-red-200'
  };
  return `<span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${map[status] || 'bg-slate-100 text-slate-600'}">${status}</span>`;
}

// ================= NAVIGATION =================
function navigateCustomer(view) {
  const map = {
    home: 'index.html',
    harga: 'harga.html',
    pesan: 'pesan.html',
    'cek-status': 'cek-status.html',
    kontak: 'kontak.html'
  };
  window.location.href = map[view] || 'index.html';
}

function toggleMobileMenu() {
  document.getElementById('mobile-menu').classList.toggle('hidden');
}

function openAdminPortal() {
  const page = document.body.dataset.page || '';
  if (page === 'login') {
    if (isAdminLoggedIn) window.location.href = 'admin.html';
    return;
  }
  if (page === 'admin') {
    if (!isAdminLoggedIn) {
      window.location.href = 'login.html';
      return;
    }
    navigateAdmin(currentAdminView);
    lucide.createIcons();
    return;
  }
  window.location.href = 'admin.html';
}

function exitAdminPortal() {
  window.location.href = 'index.html';
}

// ================= HOME RENDERING =================
function renderHomeContent() {
  const grid = document.getElementById('home-services-grid');
  const icons = ['compass', 'edit-3', 'spell-check', 'file-text', 'presentation', 'languages', 'microscope', 'palette'];
  grid.innerHTML = SERVICES.filter(s => s.active).slice(0, 4).map((s, idx) => `
    <div class="bg-surface/60 hover:bg-white p-5 rounded-[12px] border border-borderbrand hover:border-cyanbrand/50 hover:shadow-card transition flex flex-col justify-between">
      <div>
        <div class="w-9 h-9 rounded-[10px] bg-white border border-borderbrand text-navy flex items-center justify-center mb-3">
          <i data-lucide="${icons[idx % icons.length]}" class="w-4 h-4 text-cyanbrand"></i>
        </div>
        <span class="text-[11px] font-semibold uppercase tracking-wider text-cyanbrand">${s.category}</span>
        <h3 class="font-display font-bold text-base text-navy mt-1">${s.name}</h3>
        <p class="text-xs text-slatebrand mt-1.5 leading-relaxed">${s.desc}</p>
      </div>
      <div class="mt-4 pt-3 border-t border-borderbrand flex items-center justify-between">
        <span class="text-xs font-semibold text-navy">Mulai ${formatIDR(s.basePrice)}</span>
        <button type="button" onclick="selectServiceAndOrder('${s.id}')" class="text-xs font-semibold text-cyanbrand hover:text-cyanbrand-dark inline-flex items-center gap-1">
          Pesan <i data-lucide="chevron-right" class="w-3.5 h-3.5"></i>
        </button>
      </div>
    </div>
  `).join('');

  const faqEl = document.getElementById('faq-list');
  faqEl.innerHTML = FAQS.map((f, i) => `
    <div class="border border-borderbrand rounded-[12px] overflow-hidden bg-surface/40">
      <button type="button" onclick="toggleFaq(${i})" class="w-full px-5 py-4 text-left flex items-center justify-between gap-4 font-semibold text-sm text-navy hover:bg-surface transition">
        <span>${f.q}</span>
        <i data-lucide="chevron-down" id="faq-icon-${i}" class="w-4 h-4 text-slatebrand shrink-0 transition-transform"></i>
      </button>
      <div id="faq-ans-${i}" class="hidden px-5 pb-4 text-sm text-slatebrand leading-relaxed border-t border-borderbrand/60 pt-3 bg-white">
        ${f.a}
      </div>
    </div>
  `).join('');
}

function toggleFaq(idx) {
  const ans = document.getElementById(`faq-ans-${idx}`);
  const icon = document.getElementById(`faq-icon-${idx}`);
  ans.classList.toggle('hidden');
  icon.classList.toggle('rotate-180');
}

// ================= DAFTAR HARGA =================
function renderPriceList() {
  const activeServices = SERVICES.filter(s => s.active);
  const categories = ['Semua', ...new Set(activeServices.map(s => s.category))];
  const filterContainer = document.getElementById('price-category-filters');
  filterContainer.innerHTML = categories.map(cat => `
    <button type="button" onclick="setPriceCategory('${cat}')" class="px-3.5 py-2 rounded-full text-xs font-semibold border transition ${selectedPriceCategory === cat ? 'bg-navy text-white border-navy' : 'bg-white text-slatebrand border-borderbrand hover:border-navy/40 hover:text-navy'}">
      ${cat}
    </button>
  `).join('');

  const query = (document.getElementById('price-search').value || '').toLowerCase();
  const filtered = activeServices.filter(s => {
    const matchCat = selectedPriceCategory === 'Semua' || s.category === selectedPriceCategory;
    const matchQuery = s.name.toLowerCase().includes(query) || s.desc.toLowerCase().includes(query) || s.category.toLowerCase().includes(query);
    return matchCat && matchQuery;
  });

  const grid = document.getElementById('price-services-grid');
  if (!filtered.length) {
    grid.innerHTML = `<div class="bg-white rounded-[14px] border border-borderbrand p-8 text-center text-sm text-slatebrand">Layanan tidak ditemukan untuk pencarian tersebut.</div>`;
  } else {
    grid.innerHTML = `
      <div class="bg-white rounded-[14px] border border-borderbrand shadow-card overflow-hidden">
        <div class="overflow-x-auto">
          <table class="w-full text-left border-collapse min-w-[680px]">
            <thead>
              <tr class="bg-navy text-white text-xs uppercase tracking-wider">
                <th class="px-5 py-4 font-semibold">Kategori</th>
                <th class="px-5 py-4 font-semibold">Layanan &amp; Cakupan</th>
                <th class="px-5 py-4 font-semibold text-center">Estimasi</th>
                <th class="px-5 py-4 font-semibold text-right">Harga Mulai Dari</th>
                <th class="px-5 py-4 font-semibold text-right">Aksi</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-borderbrand text-sm">
              ${filtered.map((s, idx) => `
                <tr class="${idx % 2 === 1 ? 'bg-surface/40' : 'bg-white'} hover:bg-cyanbrand-light/30 transition">
                  <td class="px-5 py-4 align-top whitespace-nowrap">
                    <span class="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-semibold bg-cyanbrand-light text-navy border border-cyanbrand/20">
                      ${s.category}
                    </span>
                  </td>
                  <td class="px-5 py-4 align-top">
                    <div class="font-display font-bold text-navy">${s.name}</div>
                    <p class="text-xs text-slatebrand mt-1 leading-relaxed max-w-md">${s.desc}</p>
                  </td>
                  <td class="px-5 py-4 align-top text-center whitespace-nowrap">
                    <span class="inline-flex items-center gap-1 text-xs font-medium text-slatebrand bg-surface px-2.5 py-1 rounded-lg border border-borderbrand">
                      <i data-lucide="clock" class="w-3.5 h-3.5 text-cyanbrand"></i> ${s.duration}
                    </span>
                  </td>
                  <td class="px-5 py-4 align-top text-right whitespace-nowrap">
                    <div class="font-display font-bold text-base text-navy">${formatIDR(s.basePrice)}</div>
                    <div class="text-[11px] text-slatebrand">/ ${s.unit}</div>
                  </td>
                  <td class="px-5 py-4 align-top text-right whitespace-nowrap">
                    <button type="button" onclick="selectServiceAndOrder('${s.id}')" class="inline-flex items-center gap-1.5 px-4 py-2 rounded-[10px] bg-navy hover:bg-navy-light text-white text-xs font-semibold shadow-xs transition">
                      Pesan
                      <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>
                    </button>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }
  lucide.createIcons();
}

function setPriceCategory(cat) {
  selectedPriceCategory = cat;
  renderPriceList();
}

function selectServiceAndOrder(serviceId) {
  window.location.href = 'pesan.html?service=' + encodeURIComponent(serviceId);
}

function toggleOrderService(serviceId) {
  const idx = orderDraft.items.findIndex(i => i.serviceId === serviceId);
  if (idx >= 0) {
    orderDraft.items.splice(idx, 1);
  } else {
    orderDraft.items.push({ serviceId: serviceId, quantity: 1 });
  }
  renderOrderStep();
}

function updateOrderServiceQty(serviceId, val) {
  const item = orderDraft.items.find(i => i.serviceId === serviceId);
  if (item) {
    item.quantity = Math.max(1, parseInt(val || 1));
    const totalEst = orderDraft.items.reduce((sum, it) => {
      const s = SERVICES.find(x => x.id === it.serviceId);
      return sum + (s ? s.basePrice * it.quantity : 0);
    }, 0);
    const estEl = document.getElementById('ord-est');
    if (estEl) estEl.textContent = formatIDR(totalEst);
  }
}

function resetOrderForm() {
  orderDraft = createEmptyOrderDraft();
  orderStep = 1;
  orderSubmitted = false;
  renderOrderStep();
}

function resetTrackOrder() {
  const idEl = document.getElementById('track-order-id');
  const waEl = document.getElementById('track-wa-last4');
  const resEl = document.getElementById('track-result-container');
  if (idEl) idEl.value = '';
  if (waEl) waEl.value = '';
  if (resEl) resEl.innerHTML = '';
}

// ================= MULTI-STEP ORDER FORM =================
const STEP_LABELS = ['Layanan', 'Data Diri', 'Kebutuhan', 'Deadline', 'Dokumen', 'Tinjau'];

function renderOrderStep() {
  const stepperEl = document.getElementById('order-stepper');
  stepperEl.innerHTML = `
    <div class="grid grid-cols-6 gap-1.5 sm:gap-3">
      ${STEP_LABELS.map((lbl, idx) => {
        const num = idx + 1;
        const active = num === orderStep;
        const done = num < orderStep;
        return `
          <div class="flex flex-col items-center text-center">
            <div class="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border transition ${active ? 'bg-cyanbrand text-white border-cyanbrand shadow-sm' : done ? 'bg-navy text-white border-navy' : 'bg-white text-slatebrand border-borderbrand'}">
              ${done ? '&#10003;' : num}
            </div>
            <span class="text-[11px] mt-1.5 font-medium ${active ? 'text-navy font-semibold' : 'text-slatebrand'} hidden sm:block">${lbl}</span>
          </div>
        `;
      }).join('')}
    </div>
  `;

  const content = document.getElementById('order-step-content');
  const prevBtn = document.getElementById('btn-order-prev');
  const nextBtn = document.getElementById('btn-order-next');
  const actionsBar = document.getElementById('order-step-actions');
  actionsBar.classList.remove('hidden');

  prevBtn.style.visibility = orderStep === 1 ? 'hidden' : 'visible';
  nextBtn.innerHTML = orderStep === 6
    ? 'Kirim Permintaan <i data-lucide="send" class="w-4 h-4"></i>'
    : 'Lanjut <i data-lucide="arrow-right" class="w-4 h-4"></i>';

  const activeServices = SERVICES.filter(s => s.active);
  const totalEst = orderDraft.items.reduce((sum, it) => {
    const s = activeServices.find(x => x.id === it.serviceId);
    return sum + (s ? s.basePrice * it.quantity : 0);
  }, 0);

  if (orderStep === 1) {
    content.innerHTML = `
      <div class="space-y-4">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <h2 class="font-display font-bold text-lg text-navy">Langkah 1: Pilih Layanan (Bisa Lebih dari 1)</h2>
          <span class="text-xs font-semibold text-cyanbrand">${orderDraft.items.length} layanan dipilih</span>
        </div>
        <div class="space-y-2.5 max-h-80 overflow-y-auto pr-1">
          ${activeServices.map(s => {
            const picked = orderDraft.items.find(i => i.serviceId === s.id);
            return `
              <div class="p-3.5 rounded-[10px] border transition ${picked ? 'border-cyanbrand bg-cyanbrand-light/40' : 'border-borderbrand bg-white hover:bg-surface/60'}">
                <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <label class="flex items-start gap-3 cursor-pointer flex-1">
                    <input type="checkbox" ${picked ? 'checked' : ''} onchange="toggleOrderService('${s.id}')" class="mt-1 rounded border-borderbrand text-navy focus:ring-cyanbrand" />
                    <div>
                      <span class="text-[11px] font-semibold text-cyanbrand block">${s.category}</span>
                      <span class="text-sm font-bold text-navy">${s.name}</span>
                      <span class="text-xs text-slatebrand block">${formatIDR(s.basePrice)} / ${s.unit}</span>
                    </div>
                  </label>
                  ${picked ? `
                    <div class="flex items-center gap-2 pl-7 sm:pl-0">
                      <span class="text-xs text-slatebrand">Jumlah:</span>
                      <input type="number" min="1" max="200" value="${picked.quantity}" oninput="updateOrderServiceQty('${s.id}', this.value)" class="w-20 px-2.5 py-1.5 rounded-[8px] border border-borderbrand text-sm bg-white" />
                    </div>
                  ` : ''}
                </div>
              </div>
            `;
          }).join('')}
        </div>
        <div class="bg-surface rounded-[10px] p-4 border border-borderbrand flex items-center justify-between">
          <span class="text-xs sm:text-sm font-semibold text-navy">Total Perkiraan Biaya Awal</span>
          <span id="ord-est" class="font-display font-bold text-lg text-cyanbrand">${formatIDR(totalEst)}</span>
        </div>
      </div>
    `;
  } else if (orderStep === 2) {
    content.innerHTML = `
      <div class="space-y-4">
        <h2 class="font-display font-bold text-lg text-navy">Langkah 2: Data Pelanggan</h2>
        <div>
          <label class="block text-xs font-semibold text-navy mb-1.5">Nama Lengkap *</label>
          <input type="text" id="ord-name" value="${orderDraft.name}" placeholder="Nama lengkap Anda" class="w-full px-3.5 py-2.5 rounded-[10px] border border-borderbrand text-sm" />
        </div>
        <div class="grid sm:grid-cols-2 gap-4">
          <div>
            <label class="block text-xs font-semibold text-navy mb-1.5">Nomor WhatsApp Aktif *</label>
            <input type="tel" id="ord-wa" value="${orderDraft.whatsapp}" placeholder="0812xxxxxxxx" class="w-full px-3.5 py-2.5 rounded-[10px] border border-borderbrand text-sm" />
          </div>
          <div>
            <label class="block text-xs font-semibold text-navy mb-1.5">Email (Opsional)</label>
            <input type="email" id="ord-email" value="${orderDraft.email}" placeholder="nama@email.com" class="w-full px-3.5 py-2.5 rounded-[10px] border border-borderbrand text-sm" />
          </div>
        </div>
        <label class="flex items-start gap-2.5 pt-2 cursor-pointer">
          <input type="checkbox" id="ord-consent" ${orderDraft.consent ? 'checked' : ''} class="mt-1 rounded border-borderbrand text-navy focus:ring-cyanbrand" />
          <span class="text-xs text-slatebrand leading-relaxed">
            Saya menyetujui <button type="button" onclick="openPolicyModal('privasi')" class="text-cyanbrand font-semibold hover:underline">Kebijakan Privasi</button> dan memahami bahwa KerjainAja adalah layanan pendampingan akademik yang etis.
          </span>
        </label>
      </div>
    `;
  } else if (orderStep === 3) {
    content.innerHTML = `
      <div class="space-y-4">
        <h2 class="font-display font-bold text-lg text-navy">Langkah 3: Detail Kebutuhan</h2>
        <div class="grid sm:grid-cols-3 gap-4">
          <div class="sm:col-span-2">
            <label class="block text-xs font-semibold text-navy mb-1.5">Judul / Topik *</label>
            <input type="text" id="ord-title" value="${orderDraft.title}" placeholder="Contoh: Penyuntingan Bab 1–3 Skripsi Manajemen" class="w-full px-3.5 py-2.5 rounded-[10px] border border-borderbrand text-sm" />
          </div>
          <div>
            <label class="block text-xs font-semibold text-navy mb-1.5">Jenjang Akademik</label>
            <select id="ord-level" class="w-full px-3.5 py-2.5 rounded-[10px] border border-borderbrand text-sm bg-white">
              ${['SMA/SMK', 'D3', 'S1', 'S2', 'S3 / Umum'].map(lv => `<option value="${lv}" ${orderDraft.level === lv ? 'selected' : ''}>${lv}</option>`).join('')}
            </select>
          </div>
        </div>
        <div>
          <label class="block text-xs font-semibold text-navy mb-1.5">Deskripsi Kebutuhan *</label>
          <textarea id="ord-desc" rows="3" placeholder="Jelaskan bagian yang perlu didampingi, disunting, atau diformat..." class="w-full px-3.5 py-2.5 rounded-[10px] border border-borderbrand text-sm">${orderDraft.description}</textarea>
        </div>
        <div>
          <label class="block text-xs font-semibold text-navy mb-1.5">Instruksi Khusus / Pedoman Format (Opsional)</label>
          <input type="text" id="ord-inst" value="${orderDraft.instructions}" placeholder="Contoh: Format APA 7, font Times New Roman 12pt" class="w-full px-3.5 py-2.5 rounded-[10px] border border-borderbrand text-sm" />
        </div>
      </div>
    `;
  } else if (orderStep === 4) {
    const minDate = new Date(Date.now() + 3600000).toISOString().slice(0, 16);
    content.innerHTML = `
      <div class="space-y-4">
        <h2 class="font-display font-bold text-lg text-navy">Langkah 4: Target Deadline</h2>
        <div>
          <label class="block text-xs font-semibold text-navy mb-1.5">Tanggal & Waktu Target *</label>
          <input type="datetime-local" id="ord-deadline" min="${minDate}" value="${orderDraft.deadline}" oninput="updateDeadlinePriorityPreview(this.value)" class="w-full px-3.5 py-2.5 rounded-[10px] border border-borderbrand text-sm" />
        </div>
        <div id="ord-priority-badge" class="rounded-[10px] p-3.5 border border-borderbrand bg-surface text-xs text-slatebrand">
          Pilih tanggal & jam target untuk melihat kategori kecepatan (Kilat &lt; 12 jam +50%, Express &lt; 24 jam +25%, Reguler &ge; 24 jam).
        </div>
        <div class="bg-amber-50 border border-amber-200 rounded-[10px] p-3.5 flex items-start gap-2.5 text-xs text-amber-800">
          <i data-lucide="alert-triangle" class="w-4 h-4 shrink-0 mt-0.5"></i>
          <span>Target deadline akan ditinjau dan dikonfirmasi kembali oleh admin berdasarkan antrean dan kompleksitas layanan.</span>
        </div>
      </div>
    `;
  } else if (orderStep === 5) {
    content.innerHTML = `
      <div class="space-y-4">
        <h2 class="font-display font-bold text-lg text-navy">Langkah 5: Unggah Dokumen Pendukung</h2>
        <label class="block border-2 border-dashed border-borderbrand hover:border-cyanbrand rounded-[12px] p-8 text-center cursor-pointer bg-surface/50 transition">
          <input type="file" id="ord-file" accept=".pdf,.doc,.docx,.ppt,.pptx,.xls,.xlsx" onchange="handleOrderFileSelect(this)" class="hidden" />
          <i data-lucide="upload-cloud" class="w-8 h-8 text-cyanbrand mx-auto mb-2"></i>
          <p class="text-sm font-semibold text-navy">Klik untuk memilih dokumen pendukung</p>
          <p class="text-xs text-slatebrand mt-1">Format: PDF, DOCX, PPTX, XLSX (Maks. 10 MB)</p>
        </label>
        <div id="ord-file-preview" class="${orderDraft.fileName ? '' : 'hidden'} bg-cyanbrand-light/50 border border-cyanbrand/30 rounded-[10px] p-3.5 flex items-center justify-between">
          <div class="flex items-center gap-2.5 text-xs font-semibold text-navy">
            <i data-lucide="file" class="w-4 h-4 text-cyanbrand"></i>
            <span id="ord-file-name">${orderDraft.fileName}</span>
          </div>
          <button type="button" onclick="orderDraft.fileName=''; renderOrderStep()" class="text-xs text-red-600 font-semibold hover:underline">Hapus</button>
        </div>
        <p class="text-xs text-slatebrand flex items-center gap-1.5">
          <i data-lucide="lock" class="w-3.5 h-3.5 text-navy"></i>
          Dokumen disimpan di folder privat dan hanya dapat diakses admin yang berwenang.
        </p>
      </div>
    `;
  } else if (orderStep === 6) {
    const prioInfo = getOrderPriorityInfo(orderDraft.deadline);
    const prioFee = Math.round(totalEst * prioInfo.rate);
    const est = totalEst + prioFee;
    const selectedListHtml = orderDraft.items.map(it => {
      const s = activeServices.find(x => x.id === it.serviceId);
      if (!s) return '';
      return `<li class="flex justify-between gap-2 text-xs py-1 border-b border-borderbrand/60 last:border-0"><span class="text-navy font-medium">${s.name} (${it.quantity} ${s.unit})</span><span class="font-semibold text-navy shrink-0">${formatIDR(it.quantity * s.basePrice)}</span></li>`;
    }).join('');
    content.innerHTML = `
      <div class="space-y-4">
        <h2 class="font-display font-bold text-lg text-navy">Langkah 6: Tinjau & Kirim Permintaan</h2>
        <div class="bg-surface rounded-[12px] border border-borderbrand p-4 space-y-3 text-sm">
          <div>
            <span class="text-xs font-semibold text-slatebrand block mb-1.5">Rincian Layanan & Prediksi Harga</span>
            <ul class="bg-white rounded-[8px] border border-borderbrand px-3 py-2">${selectedListHtml}</ul>
          </div>
          <div class="flex justify-between gap-2"><span class="text-slatebrand">Pelanggan</span><span class="font-semibold text-navy text-right">${orderDraft.name} (${orderDraft.whatsapp})</span></div>
          <div class="flex justify-between gap-2"><span class="text-slatebrand">Topik</span><span class="font-semibold text-navy text-right">${orderDraft.title} (${orderDraft.level})</span></div>
          <div class="flex justify-between gap-2"><span class="text-slatebrand">Target Deadline</span><span class="font-semibold text-navy text-right">${orderDraft.deadline.replace('T', ' ')}</span></div>
          <div class="flex justify-between gap-2"><span class="text-slatebrand">Kecepatan Layanan</span><span class="font-semibold text-navy text-right">${prioInfo.label}${prioFee > 0 ? ' (' + formatIDR(prioFee) + ')' : ''}</span></div>
          <div class="flex justify-between gap-2"><span class="text-slatebrand">Dokumen</span><span class="font-semibold text-navy text-right">${orderDraft.fileName || 'Tidak ada file'}</span></div>
          <div class="border-t border-borderbrand pt-2.5 flex justify-between gap-2">
            <span class="font-semibold text-navy">Perkiraan Biaya Awal</span>
            <span class="font-display font-bold text-base text-cyanbrand">${formatIDR(est)}</span>
          </div>
        </div>
        <p class="text-xs text-slatebrand">Dengan mengirim permintaan ini, sistem akan membuat Kode Pesanan unik. Pesanan baru akan berstatus <strong>Menunggu Verifikasi</strong> sampai admin meninjaunya.</p>
      </div>
    `;
  }
  lucide.createIcons();
}

function handleOrderFileSelect(input) {
  const file = input.files[0];
  if (!file) return;
  if (file.size > 10 * 1024 * 1024) {
    showToast('Ukuran file melebihi batas 10 MB.', 'error');
    input.value = '';
    return;
  }
  orderDraft.fileName = `${file.name} (${(file.size / 1024 / 1024).toFixed(2)} MB)`;
  renderOrderStep();
}

function prevOrderStep() {
  if (orderStep > 1) {
    orderStep--;
    renderOrderStep();
  }
}

function nextOrderStep() {
  if (orderStep === 1) {
    if (!orderDraft.items.length) {
      showToast('Pilih minimal 1 layanan terlebih dahulu.', 'error');
      return;
    }
  } else if (orderStep === 2) {
    orderDraft.name = document.getElementById('ord-name').value.trim();
    orderDraft.whatsapp = document.getElementById('ord-wa').value.trim();
    orderDraft.email = document.getElementById('ord-email').value.trim();
    orderDraft.consent = document.getElementById('ord-consent').checked;
    if (!orderDraft.name || orderDraft.whatsapp.length < 9) {
      showToast('Mohon isi nama lengkap dan nomor WhatsApp yang valid.', 'error');
      return;
    }
    if (!orderDraft.consent) {
      showToast('Mohon setujui Kebijakan Privasi terlebih dahulu.', 'error');
      return;
    }
  } else if (orderStep === 3) {
    orderDraft.title = document.getElementById('ord-title').value.trim();
    orderDraft.level = document.getElementById('ord-level').value;
    orderDraft.description = document.getElementById('ord-desc').value.trim();
    orderDraft.instructions = document.getElementById('ord-inst').value.trim();
    if (!orderDraft.title || !orderDraft.description) {
      showToast('Judul topik dan deskripsi kebutuhan wajib diisi.', 'error');
      return;
    }
  } else if (orderStep === 4) {
    orderDraft.deadline = document.getElementById('ord-deadline').value;
    if (!orderDraft.deadline || new Date(orderDraft.deadline) <= new Date()) {
      showToast('Pilih tanggal dan waktu deadline di masa mendatang.', 'error');
      return;
    }
  } else if (orderStep === 6) {
    submitNewOrder();
    return;
  }

  orderStep++;
  renderOrderStep();
}

async function submitNewOrder() {
  const selectedDetails = orderDraft.items.map(it => {
    const s = SERVICES.find(x => x.id === it.serviceId);
    return s ? { service: s, quantity: it.quantity } : null;
  }).filter(Boolean);
  const serviceIds = selectedDetails.map(d => d.service.id).join(', ');
  const serviceNames = selectedDetails.map(d => `${d.service.name} (${d.quantity}x)`).join(', ');
  const baseEst = selectedDetails.reduce((sum, d) => sum + d.service.basePrice * d.quantity, 0);
  const prioInfo = getOrderPriorityInfo(orderDraft.deadline);
  const est = Math.round(baseEst * (1 + prioInfo.rate));

  let randomCode = 'KA-' + Math.random().toString(36).substring(2, 8).toUpperCase();
  if (IS_LIVE_API) {
    showLoading('Mengirim permintaan pesanan...');
    try {
      const res = await apiPost({
        action: 'createOrder',
        name: orderDraft.name,
        whatsapp: orderDraft.whatsapp,
        email: orderDraft.email,
        items: orderDraft.items,
        serviceId: serviceIds,
        quantity: selectedDetails.reduce((a, b) => a + b.quantity, 0),
        description: orderDraft.description,
        instructions: orderDraft.instructions,
        deadline: orderDraft.deadline
      });
      if (!res.ok) { showToast(res.error || 'Gagal mengirim pesanan.', 'error'); return; }
      randomCode = res.orderId;
    } catch (err) {
      showToast(err.message, 'error');
      return;
    } finally {
      hideLoading();
    }
  }
  const nowStr = new Date().toISOString().slice(0, 16).replace('T', ' ');

  const newOrder = {
    orderId: randomCode,
    customerName: orderDraft.name,
    whatsapp: orderDraft.whatsapp,
    email: orderDraft.email,
    serviceId: serviceIds,
    serviceName: serviceNames,
    quantity: selectedDetails.reduce((a, b) => a + b.quantity, 0),
    title: orderDraft.title,
    level: orderDraft.level,
    description: orderDraft.description,
    instructions: orderDraft.instructions,
    deadline: orderDraft.deadline,
    createdAt: nowStr,
    orderStatus: 'Menunggu Verifikasi',
    paymentStatus: 'Belum Ditagihkan',
    estimatedTotal: est,
    finalTotal: 0,
    fileName: orderDraft.fileName || 'Tidak ada lampiran',
    customerNote: 'Permintaan telah diterima sistem. Menunggu verifikasi admin.',
    internalNote: 'Pesanan baru dari formulir web.',
    timeline: [{ time: nowStr, status: 'Menunggu Verifikasi', note: 'Permintaan pesanan dikirim oleh pelanggan.' }]
  };

  ORDERS.unshift(newOrder);
  ACTIVITY_LOGS.unshift({ time: nowStr, actor: 'Sistem', action: 'Pesanan Baru', target: randomCode, detail: `${serviceNames} oleh ${orderDraft.name}` });

  orderSubmitted = true;
  document.getElementById('order-step-actions').classList.add('hidden');
  const waLast4 = orderDraft.whatsapp.slice(-4);
  orderDraft = createEmptyOrderDraft();
  document.getElementById('order-step-content').innerHTML = `
    <div class="text-center py-4 space-y-4">
      <div class="w-14 h-14 rounded-full bg-green-50 text-green-600 flex items-center justify-center mx-auto">
        <i data-lucide="check-circle-2" class="w-8 h-8"></i>
      </div>
      <h2 class="font-display font-bold text-xl text-navy">Permintaan Berhasil Dikirim!</h2>
      <p class="text-sm text-slatebrand max-w-md mx-auto">Simpan Kode Pesanan di bawah ini. Admin akan meninjau kebutuhan Anda dan menghubungi melalui WhatsApp sebelum pesanan disetujui.</p>
      <div class="inline-block bg-surface border border-borderbrand rounded-[12px] px-6 py-3">
        <span class="text-xs text-slatebrand block">Kode Pesanan Anda</span>
        <span class="font-display font-extrabold text-2xl text-navy tracking-wider">${randomCode}</span>
      </div>
      <div class="flex flex-col sm:flex-row justify-center gap-3 pt-2">
        <button type="button" onclick="window.location.href='cek-status.html?code=' + encodeURIComponent('${randomCode}') + '&wa=' + encodeURIComponent('${waLast4}')" class="px-5 py-2.5 rounded-[10px] bg-navy text-white text-sm font-semibold hover:bg-navy-light transition">
          Pantau di Cek Status
        </button>
        <button type="button" onclick="openWhatsAppPreview('Halo Admin KerjainAja, saya baru saja mengirim permintaan pesanan dengan kode: ${randomCode}.')" class="px-5 py-2.5 rounded-[10px] border border-borderbrand text-navy text-sm font-semibold hover:bg-surface transition">
          Konfirmasi ke WhatsApp
        </button>
        <button type="button" onclick="resetOrderForm()" class="px-5 py-2.5 rounded-[10px] border border-cyanbrand text-cyanbrand text-sm font-semibold hover:bg-cyanbrand-light transition">
          Buat Pesanan Baru
        </button>
      </div>
    </div>
  `;
  lucide.createIcons();
  showToast(`Pesanan ${randomCode} berhasil dibuat!`, 'success');
}

// ================= CEK STATUS =================
function quickFillTrack(code, last4) {
  document.getElementById('track-order-id').value = code;
  document.getElementById('track-wa-last4').value = last4;
  renderTrackedOrder(code, last4);
}

function handleTrackOrder(e) {
  e.preventDefault();
  const code = document.getElementById('track-order-id').value.trim().toUpperCase();
  const last4 = document.getElementById('track-wa-last4').value.trim();
  renderTrackedOrder(code, last4);
}

let lastTrackedWa4 = '';
async function renderTrackedOrder(code, last4) {
  lastTrackedWa4 = last4;
  const container = document.getElementById('track-result-container');
  let found = ORDERS.find(o => o.orderId === code && o.whatsapp.slice(-4) === last4);
  if (IS_LIVE_API) {
    showLoading('Mencari status pesanan...');
    try {
      const res = await apiGet({ action: 'trackOrder', orderId: code, waLast4: last4 });
      found = res.ok ? res.order : null;
    } catch (err) {
      showToast(err.message, 'error');
      return;
    } finally {
      hideLoading();
    }
  }
  if (!found) {
    container.innerHTML = `
      <div class="bg-red-50 border border-red-200 rounded-[12px] p-5 text-sm text-red-700 flex items-start gap-3">
        <i data-lucide="alert-circle" class="w-5 h-5 shrink-0 mt-0.5"></i>
        <div>
          <strong>Pesanan tidak ditemukan.</strong> Pastikan Kode Pesanan dan 4 digit terakhir nomor WhatsApp sesuai.
        </div>
      </div>
    `;
    lucide.createIcons();
    return;
  }

  container.innerHTML = `
    <div class="bg-white rounded-[14px] border border-borderbrand shadow-card p-5 sm:p-6 space-y-5 fade-in">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-borderbrand">
        <div>
          <span class="text-xs text-slatebrand">Kode Pesanan</span>
          <h3 class="font-display font-bold text-xl text-navy">${found.orderId}</h3>
        </div>
        <div class="flex flex-wrap gap-2">
          ${getStatusBadge(found.orderStatus)}
          ${getPaymentBadge(found.paymentStatus)}
        </div>
      </div>

      <div class="grid sm:grid-cols-2 gap-4 text-sm">
        <div><span class="text-xs text-slatebrand block">Tanggal Masuk</span><strong class="text-navy">${String(found.createdAt || '').slice(0, 10)}</strong></div>
        <div><span class="text-xs text-slatebrand block">Target Deadline</span><strong class="text-navy">${String(found.deadline || '').replace('T', ' ')}</strong></div>
      </div>

      <div class="bg-surface rounded-[10px] p-4 border border-borderbrand space-y-2">
        <span class="text-xs font-semibold text-navy block">Rincian Layanan & Estimasi Harga</span>
        ${renderServiceBreakdownList(found.serviceName)}
        <div class="pt-2 mt-2 border-t border-borderbrand flex flex-wrap justify-between gap-2 text-xs">
          <span>Prediksi Awal: <strong>${formatIDR(found.estimatedTotal || 0)}</strong></span>
          <span>Harga Final Admin: <strong class="text-cyanbrand">${found.finalTotal > 0 ? formatIDR(found.finalTotal) : 'Menunggu Penetapan Admin'}</strong></span>
        </div>
      </div>

      <div class="bg-surface rounded-[10px] p-4 border border-borderbrand text-xs sm:text-sm text-navy-text">
        <span class="font-semibold text-navy block mb-1">Catatan untuk Pelanggan:</span>
        ${found.customerNote}
      </div>

      <div>
        <h4 class="font-semibold text-sm text-navy mb-3">Riwayat Progres</h4>
        <div class="space-y-3 border-l-2 border-cyanbrand/40 pl-4">
          ${found.timeline.map(t => `
            <div class="relative">
              <span class="w-2.5 h-2.5 rounded-full bg-cyanbrand absolute -left-[21px] top-1.5"></span>
              <p class="text-xs text-slatebrand">${formatDisplayTime(t.time)}</p>
              <p class="text-sm font-semibold text-navy">${t.status}</p>
              <p class="text-xs text-slatebrand">${t.note}</p>
            </div>
          `).join('')}
        </div>
      </div>

      ${found.orderStatus === 'Selesai' && found.paymentStatus !== 'Lunas' ? `
        <div class="bg-cyanbrand-light/60 border border-cyanbrand/30 rounded-[12px] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div class="text-xs text-navy">
            <strong class="block text-sm">Pesanan Selesai!</strong>
            ${found.hasProof ? 'Bukti pembayaran sudah dikirim dan sedang menunggu verifikasi admin.' : 'Silakan lakukan pembayaran melalui QRIS dan unggah bukti pembayaran.'}
          </div>
          <button type="button" onclick="openQrisPaymentModal('${found.orderId}', ${found.finalTotal > 0 ? found.finalTotal : (found.estimatedTotal || 0)})" class="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-[10px] bg-navy hover:bg-navy-light text-white text-xs font-semibold shadow-sm transition shrink-0">
            <i data-lucide="qr-code" class="w-4 h-4"></i>
            ${found.hasProof ? 'Kirim Ulang Bukti Pembayaran' : 'Lanjutkan Pembayaran'}
          </button>
        </div>
      ` : ''}

      ${found.orderStatus === 'Selesai' && found.paymentStatus === 'Lunas' ? `
        <div class="bg-green-50 border border-green-200 rounded-[12px] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div class="text-xs text-green-800">
            <strong class="block text-sm">Pembayaran Terverifikasi (Lunas)</strong>
            Terima kasih! Silakan akses folder Google Drive hasil pekerjaan Anda.
          </div>
          <a href="${found.deliverableUrl || '#'}" target="_blank" rel="noopener" class="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-[10px] bg-green-600 hover:bg-green-700 text-white text-xs font-semibold shadow-sm transition shrink-0">
            <i data-lucide="folder-open" class="w-4 h-4"></i>
            Lihat Folder Hasil (Google Drive)
          </a>
        </div>
      ` : ''}

      <div class="pt-2 flex flex-wrap justify-between gap-2">
        <button type="button" onclick="resetTrackOrder()" class="inline-flex items-center gap-1.5 px-4 py-2 rounded-[10px] border border-borderbrand text-navy text-xs font-semibold hover:bg-surface transition">
          <i data-lucide="rotate-ccw" class="w-3.5 h-3.5"></i>
          Cek Pesanan Lain (Reset)
        </button>
        <button type="button" onclick="openWhatsAppPreview('Halo Admin KerjainAja, saya ingin menanyakan pesanan dengan kode: ${found.orderId}.')" class="inline-flex items-center gap-2 px-4 py-2 rounded-[10px] bg-green-600 hover:bg-green-700 text-white text-xs font-semibold transition">
          <i data-lucide="message-circle" class="w-4 h-4"></i>
          Hubungi Admin via WhatsApp
        </button>
      </div>
    </div>
  `;
  lucide.createIcons();
}

function openQrisPaymentModal(orderId, amount) {
  openModal(`Pembayaran QRIS — ${orderId}`, `
    <div class="space-y-4">
      <div class="bg-cyanbrand-light/70 border border-cyanbrand/30 rounded-[12px] p-4 text-center">
        <span class="text-xs text-slatebrand block">Total Nominal yang Harus Dibayarkan</span>
        <span class="font-display font-extrabold text-2xl text-navy">${formatIDR(amount)}</span>
      </div>

      <div class="border border-borderbrand rounded-[12px] p-4 bg-white text-center space-y-2">
        <img src="assets/qris.png" alt="Kode QRIS KerjainAja" onerror="this.classList.add('hidden'); document.getElementById('qris-fallback').classList.remove('hidden');" class="max-w-[240px] w-full mx-auto rounded-[10px] border border-borderbrand" />
        <div id="qris-fallback" class="hidden py-6 px-4 bg-surface rounded-[10px] text-xs text-slatebrand">
          Gambar QRIS belum ditemukan. Pastikan file QRIS Anda diletakkan di <code>assets/qris.png</code>.
        </div>
        <p class="text-[11px] text-slatebrand">Scan QRIS di atas melalui aplikasi m-Banking atau e-Wallet sesuai nominal.</p>
      </div>

      <div class="space-y-2">
        <label class="block text-xs font-semibold text-navy">Unggah Bukti Pembayaran (Gambar JPG/PNG) *</label>
        <input type="file" id="qris-proof-file" accept="image/png,image/jpeg,image/webp" class="w-full text-xs file:mr-3 file:py-2 file:px-4 file:rounded-[8px] file:border-0 file:text-xs file:font-semibold file:bg-navy file:text-white hover:file:bg-navy-light cursor-pointer" />
        <p class="text-[11px] text-slatebrand">Bukti akan disimpan ke Google Drive untuk diverifikasi oleh admin.</p>
      </div>
    </div>
  `, `
    <button type="button" onclick="closeModal()" class="px-4 py-2 rounded-[10px] border border-borderbrand text-xs font-semibold text-navy">Batal</button>
    <button type="button" onclick="submitPaymentProof('${orderId}', ${amount})" class="px-5 py-2 rounded-[10px] bg-navy hover:bg-navy-light text-white text-xs font-semibold">Kirim Bukti Pembayaran</button>
  `);
}

function submitPaymentProof(orderId, amount) {
  const inp = document.getElementById('qris-proof-file');
  const file = inp && inp.files[0];
  if (!file) {
    showToast('Pilih gambar bukti pembayaran terlebih dahulu.', 'error');
    return;
  }
  if (file.size > 5 * 1024 * 1024) {
    showToast('Ukuran gambar maksimal 5 MB.', 'error');
    return;
  }

  const reader = new FileReader();
  reader.onload = async () => {
    const base64Data = String(reader.result || '').split(',')[1] || '';
    if (IS_LIVE_API) {
      showLoading('Mengunggah bukti pembayaran ke Google Drive...');
      try {
        const res = await apiPost({
          action: 'uploadPaymentProof',
          orderId: orderId,
          waLast4: lastTrackedWa4,
          fileName: file.name,
          mimeType: file.type,
          base64Data: base64Data,
          amount: amount
        });
        if (!res.ok) { showToast(res.error || 'Gagal mengunggah bukti.', 'error'); return; }
      } catch (err) {
        showToast(err.message, 'error');
        return;
      } finally {
        hideLoading();
      }
    }
    closeModal();
    showToast('Bukti pembayaran berhasil dikirim! Menunggu verifikasi admin.', 'success');
    renderTrackedOrder(orderId, lastTrackedWa4);
  };
  reader.readAsDataURL(file);
}

function handleContactSubmit(e) {
  e.preventDefault();
  const name = document.getElementById('contact-name').value.trim();
  const wa = document.getElementById('contact-wa').value.trim();
  const msg = document.getElementById('contact-msg').value.trim();
  const text = `Halo Admin KerjainAja,\nNama: ${name}\nNo. WhatsApp: ${wa}\n\nPertanyaan:\n${msg}`;
  openWhatsAppPreview(text);
  e.target.reset();
}

// ================= MODALS =================
function openModal(title, bodyHtml, footerHtml = '') {
  document.getElementById('modal-title').textContent = title;
  document.getElementById('modal-body').innerHTML = bodyHtml;
  document.getElementById('modal-footer').innerHTML = footerHtml || `<button type="button" onclick="closeModal()" class="px-4 py-2 rounded-[10px] bg-navy text-white text-xs font-semibold">Tutup</button>`;
  document.getElementById('modal-overlay').classList.remove('hidden');
  lucide.createIcons();
}

function closeModal() {
  document.getElementById('modal-overlay').classList.add('hidden');
}

const OFFICIAL_WA_NUMBER = '6285137225921';

function openWhatsAppPreview(prefilledText) {
  const url = 'https://wa.me/' + OFFICIAL_WA_NUMBER + '?text=' + encodeURIComponent(prefilledText);
  window.open(url, '_blank', 'noopener');
}

function copyText(txt) {
  if (navigator.clipboard) {
    navigator.clipboard.writeText(txt).catch(() => {});
  } else {
    const ta = document.createElement('textarea');
    ta.value = txt;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    ta.remove();
  }
  showToast('Teks disalin ke clipboard.', 'success');
}

function openPolicyModal(type) {
  if (type === 'privasi') {
    openModal('KEBIJAKAN PRIVASI — KerjainAja', `
      <div class="space-y-3 text-xs sm:text-sm leading-relaxed">
        <p class="text-slatebrand">Terakhir diperbarui: 8 Desember 2026</p>
        <h4 class="font-bold text-navy">1. Pendahuluan</h4>
        <p>Selamat datang di KerjainAja. Kami menghargai privasi dan keamanan informasi setiap pengguna yang mengakses serta menggunakan layanan kami. Kebijakan Privasi ini menjelaskan bagaimana KerjainAja mengumpulkan, menggunakan, menyimpan, mengelola, dan melindungi informasi pribadi pengguna ketika mengakses website maupun menggunakan layanan kami. Dengan menggunakan layanan KerjainAja, pengguna dianggap telah membaca dan memahami kebijakan privasi ini.</p>
        <h4 class="font-bold text-navy">2. Informasi yang Kami Kumpulkan</h4>
        <ul class="list-disc pl-5 space-y-1">
          <li><strong>Informasi Identitas:</strong> Nama pengguna atau pelanggan.</li>
          <li><strong>Informasi Kontak:</strong> Nomor WhatsApp atau informasi komunikasi lainnya.</li>
          <li><strong>Informasi Pemesanan:</strong> Jenis layanan, deskripsi pekerjaan, tenggat waktu, serta detail permintaan pelanggan.</li>
          <li><strong>Dokumen Pendukung:</strong> File, referensi, materi, atau dokumen yang diberikan pelanggan untuk keperluan konsultasi dan pengerjaan layanan.</li>
          <li><strong>Informasi Transaksi:</strong> Bukti pembayaran dan informasi terkait status pembayaran.</li>
        </ul>
        <h4 class="font-bold text-navy">3. Tujuan Penggunaan Informasi</h4>
        <ol class="list-decimal pl-5 space-y-1">
          <li>Memproses dan mengelola pemesanan layanan.</li>
          <li>Menghubungi pelanggan terkait perkembangan pesanan.</li>
          <li>Memahami kebutuhan dan spesifikasi layanan pelanggan.</li>
          <li>Melakukan konfirmasi pembayaran.</li>
          <li>Menyampaikan hasil pekerjaan atau dokumen yang telah disepakati.</li>
          <li>Meningkatkan kualitas pelayanan KerjainAja.</li>
          <li>Menangani keluhan, permintaan revisi, maupun permasalahan layanan.</li>
        </ol>
        <h4 class="font-bold text-navy">4. Penyimpanan dan Keamanan Data</h4>
        <p>KerjainAja berupaya menjaga keamanan informasi pelanggan melalui pengelolaan akses dan penyimpanan dokumen secara terbatas. Dokumen pelanggan dapat disimpan melalui layanan penyimpanan digital seperti Google Drive untuk mendukung proses pelayanan. Kami berupaya mencegah akses, penggunaan, pengubahan, maupun penyebaran informasi tanpa izin, namun kami tidak dapat menjamin keamanan data secara mutlak terhadap seluruh risiko keamanan digital di luar kendali kami.</p>
        <h4 class="font-bold text-navy">5. Kerahasiaan Informasi</h4>
        <p>KerjainAja berkomitmen menjaga kerahasiaan informasi pelanggan dan tidak akan menjual, menyewakan, atau menyebarluaskan informasi pribadi pelanggan kepada pihak lain untuk kepentingan komersial. Informasi hanya dapat dibagikan apabila mendapatkan persetujuan pelanggan, diperlukan untuk mendukung proses pelayanan yang telah disepakati, atau diwajibkan oleh peraturan perundang-undangan.</p>
        <h4 class="font-bold text-navy">6. Penyimpanan dan Penghapusan Data</h4>
        <p>Data dan dokumen pelanggan disimpan selama masih diperlukan untuk kepentingan pelayanan, administrasi, dan penyelesaian transaksi. Pelanggan dapat mengajukan permintaan penghapusan data atau dokumen pribadi melalui kontak resmi KerjainAja.</p>
        <h4 class="font-bold text-navy">7. Hak Pengguna</h4>
        <p>Pelanggan berhak mengetahui informasi pribadi yang dikumpulkan, meminta perbaikan informasi yang tidak akurat, meminta penghapusan informasi pribadi sesuai ketentuan yang berlaku, mengetahui tujuan penggunaan informasi, serta mengajukan pertanyaan atau keluhan terkait pengelolaan data pribadi.</p>
        <h4 class="font-bold text-navy">8. Perubahan Kebijakan Privasi</h4>
        <p>KerjainAja dapat memperbarui Kebijakan Privasi ini sewaktu-waktu dan setiap perubahan akan ditampilkan melalui halaman website ini.</p>
        <h4 class="font-bold text-navy">9. Hubungi Kami</h4>
        <p><strong>KerjainAja</strong><br/>Kontak: 085137225921<br/>Email: kerjainajaofficial@gmail.com</p>
      </div>
    `);
  } else {
    openModal('KETENTUAN LAYANAN — KerjainAja', `
      <div class="space-y-3 text-xs sm:text-sm leading-relaxed">
        <p class="text-slatebrand">Terakhir diperbarui: 8 Desember 2026</p>
        <h4 class="font-bold text-navy">1. Pendahuluan</h4>
        <p>Selamat datang di KerjainAja, layanan bantuan akademik yang menyediakan berbagai layanan pendukung kebutuhan pendidikan, seperti konsultasi, pendampingan, penyuntingan, pembuatan materi pembelajaran, desain, dan layanan akademik lainnya. Dengan melakukan pemesanan, pelanggan dianggap telah membaca, memahami, dan menyetujui ketentuan layanan ini.</p>
        <h4 class="font-bold text-navy">2. Ruang Lingkup Layanan</h4>
        <p>KerjainAja menyediakan layanan bantuan akademik berdasarkan kebutuhan dan kesepakatan dengan pelanggan. Layanan kami ditujukan untuk membantu proses pembelajaran dan pengembangan kemampuan akademik, bukan untuk menggantikan tanggung jawab akademik pelanggan.</p>
        <h4 class="font-bold text-navy">3. Prosedur Pemesanan</h4>
        <ol class="list-decimal pl-5 space-y-1">
          <li>Pelanggan memilih jenis layanan yang tersedia.</li>
          <li>Pelanggan mengisi informasi pemesanan sesuai kebutuhan.</li>
          <li>Pelanggan mengirimkan detail pekerjaan dan dokumen pendukung jika diperlukan.</li>
          <li>Admin melakukan pemeriksaan terhadap permintaan pelanggan.</li>
          <li>Admin memberikan informasi harga dan estimasi waktu pengerjaan.</li>
          <li>Pelanggan melakukan konfirmasi pemesanan dan pembayaran sesuai kesepakatan.</li>
          <li>Layanan mulai diproses setelah persyaratan pemesanan terpenuhi.</li>
        </ol>
        <h4 class="font-bold text-navy">4. Harga dan Pembayaran</h4>
        <p>Harga layanan mengikuti daftar harga di website atau penawaran langsung dari admin dan dapat berubah berdasarkan tingkat kesulitan, jumlah pekerjaan, serta kebutuhan khusus. Biaya tambahan akan disepakati terlebih dahulu. Pekerjaan diproses setelah pembayaran atau kesepakatan pembayaran dinyatakan valid oleh admin.</p>
        <h4 class="font-bold text-navy">5. Waktu Pengerjaan</h4>
        <p>Estimasi pengerjaan disampaikan sebelum pesanan dikonfirmasi dan dihitung berdasarkan kesepakatan. Perubahan tenggat waktu harus mendapatkan persetujuan kedua belah pihak.</p>
        <h4 class="font-bold text-navy">6. Revisi dan Perbaikan</h4>
        <p>Pelanggan dapat mengajukan revisi apabila hasil layanan tidak sesuai kesepakatan awal (berlaku untuk ruang lingkup yang disepakati). Perubahan instruksi atau penambahan materi menyeluruh dapat dikenakan biaya tambahan. Permintaan revisi disampaikan melalui kontak resmi KerjainAja.</p>
        <h4 class="font-bold text-navy">7. Tanggung Jawab Pelanggan</h4>
        <p>Pelanggan wajib memberikan informasi yang benar dan lengkap, instruksi yang jelas, memastikan dokumen sah digunakan, melakukan pembayaran sesuai kesepakatan, serta menggunakan hasil layanan secara bertanggung jawab sesuai ketentuan akademik yang berlaku.</p>
        <h4 class="font-bold text-navy">8. Kerahasiaan dan Hak Kekayaan Intelektual</h4>
        <p>KerjainAja menghormati kerahasiaan dokumen pelanggan. Pelanggan bertanggung jawab memastikan materi tidak melanggar hak cipta pihak lain, serta wajib memperhatikan hak kekayaan intelektual dalam penggunaan, pengutipan, dan publikasi. KerjainAja tidak bertanggung jawab atas penyalahgunaan hasil layanan oleh pelanggan.</p>
        <h4 class="font-bold text-navy">9. Batasan Tanggung Jawab</h4>
        <p>KerjainAja tidak menjamin bahwa penggunaan layanan akan menghasilkan nilai akademik, kelulusan, persetujuan dosen, atau pencapaian tertentu. Keputusan akademik sepenuhnya menjadi kewenangan institusi pendidikan, dosen, maupun pihak terkait.</p>
        <h4 class="font-bold text-navy">10. Perubahan Ketentuan Layanan</h4>
        <p>KerjainAja berhak memperbarui Ketentuan Layanan ini sewaktu-waktu dan pembaruan akan diinformasikan melalui website KerjainAja.</p>
        <h4 class="font-bold text-navy">11. Hubungi Kami</h4>
        <p><strong>KerjainAja</strong><br/>Kontak: 085137225921<br/>Email: kerjainajaofficial@gmail.com</p>
      </div>
    `);
  }
}

// ================= ADMIN LOGIC =================
function toggleAdminPassword() {
  const inp = document.getElementById('admin-password');
  inp.type = inp.type === 'password' ? 'text' : 'password';
}

async function loadAdminDashboardLive(token, silent = false) {
  if (!IS_LIVE_API) return true;
  if (!silent) showLoading('Memuat data dashboard...');
  try {
    const dashRes = await apiPost({ action: 'adminGetDashboard', token: token });
    if (!dashRes.ok) {
      if (!silent) clearAdminSession();
      return false;
    }
    const prevCount = ORDERS.length;
    ORDERS.length = 0;
    (dashRes.orders || []).forEach(r => ORDERS.push({
      orderId: r.order_id,
      customerName: r.customer_name || r.customer_id,
      whatsapp: String(r.customer_whatsapp || ''),
      email: r.customer_email || '',
      serviceId: r.service_id, serviceName: r.service_name_snapshot, quantity: 1,
      title: r.service_name_snapshot, level: '-', description: r.description,
      instructions: r.instructions, deadline: String(r.deadline || ''), createdAt: String(r.created_at || ''),
      orderStatus: r.order_status, paymentStatus: r.payment_status,
      estimatedTotal: Number(r.estimated_total || 0), finalTotal: Number(r.final_total || 0),
      fileName: r.drive_folder_id || '-', proofFileId: r.proof_file_id || '', customerNote: r.customer_visible_note || '',
      internalNote: r.internal_note || '', timeline: []
    }));
    INVOICES.length = 0;
    (dashRes.invoices || []).forEach(inv => INVOICES.push({
      invoiceId: inv.invoice_id,
      orderId: inv.order_id,
      customerName: (ORDERS.find(x => x.orderId === inv.order_id)?.customerName) || inv.order_id,
      issuedAt: String(inv.issued_at || ''),
      dueAt: String(inv.due_at || ''),
      subtotal: Number(inv.subtotal || 0),
      discount: Number(inv.discount || 0),
      total: Number(inv.total || 0),
      paidAmount: Number(inv.paid_amount || 0),
      status: inv.invoice_status || 'Terbit'
    }));
    if (Array.isArray(dashRes.services) && dashRes.services.length) {
      SERVICES.length = 0;
      dashRes.services.forEach(sv => SERVICES.push({
        id: sv.service_id, category: sv.category, name: sv.name, desc: sv.description,
        unit: sv.unit, basePrice: Number(sv.base_price || 0), duration: sv.estimated_duration,
        active: String(sv.active).toUpperCase() === 'TRUE'
      }));
    }
    ACTIVITY_LOGS.length = 0;
    (dashRes.activityLogs || []).forEach(lg => ACTIVITY_LOGS.push({
      time: String(lg.created_at || ''),
      actor: lg.actor || 'Admin',
      action: lg.action || '',
      target: lg.entity_id || '',
      detail: lg.new_value_summary || ''
    }));

    if (silent && ORDERS.length > prevCount) {
      showToast('Pesanan baru masuk! Dashboard diperbarui otomatis.', 'success');
      if (currentAdminView === 'dashboard' || currentAdminView === 'pesanan') {
        renderAdminView();
      }
    }
    return true;
  } catch (e) {
    return false;
  } finally {
    if (!silent) hideLoading();
  }
}

function startAdminAutoPoll() {
  if (adminPollTimer) clearInterval(adminPollTimer);
  if (!IS_LIVE_API) return;
  adminPollTimer = setInterval(() => {
    if (!isAdminLoggedIn) return;
    const sess = getValidAdminSession();
    if (!sess) {
      logoutAdmin();
      showToast('Sesi admin berakhir setelah 1 jam. Silakan login ulang.', 'warning');
      return;
    }
    loadAdminDashboardLive(sess.token, true);
  }, 15000);
}

async function handleAdminLogin(e) {
  e.preventDefault();
  const u = document.getElementById('admin-username').value.trim();
  const p = document.getElementById('admin-password').value;
  const err = document.getElementById('admin-login-error');
  if (IS_LIVE_API) {
    showLoading('Memverifikasi akun admin...');
    try {
      const res = await apiPost({ action: 'adminLogin', username: u, password: p });
      if (!res.ok) { hideLoading(); err.classList.remove('hidden'); return; }
      setAdminToken(res.token);
      saveAdminSession(res.token);
      await loadAdminDashboardLive(res.token, false);
      err.classList.add('hidden');
      isAdminLoggedIn = true;
      openAdminPortal();
      startAdminAutoPoll();
    } catch (ex) {
      hideLoading();
      err.classList.remove('hidden');
    }
    return;
  }
  if ((u === 'admin' && p === 'kerjainaja2026') || (u === 'KerjainAja' && p === 'KerjainAjaTerbaru')) {
    err.classList.add('hidden');
    isAdminLoggedIn = true;
    saveAdminSession('demo');
    ACTIVITY_LOGS.unshift({ time: new Date().toISOString().slice(0, 16).replace('T', ' '), actor: 'Admin', action: 'Login', target: 'Dashboard', detail: 'Berhasil masuk ke panel admin' });
    openAdminPortal();
  } else {
    err.classList.remove('hidden');
  }
}

function logoutAdmin() {
  if (adminPollTimer) clearInterval(adminPollTimer);
  clearAdminSession();
  isAdminLoggedIn = false;
  window.location.href = 'login.html';
}

function toggleAdminSidebar() {
  document.getElementById('admin-sidebar').classList.toggle('-translate-x-full');
  document.getElementById('admin-sidebar-backdrop').classList.toggle('hidden');
}

function navigateAdmin(view) {
  currentAdminView = view;
  try { localStorage.setItem('kerjainaja_admin_view', view); } catch (e) {}
  document.querySelectorAll('.admin-nav-btn').forEach(btn => {
    const active = btn.dataset.adminNav === view;
    btn.className = `admin-nav-btn w-full flex items-center gap-3 px-3.5 py-2.5 rounded-[10px] text-left transition ${active ? 'bg-cyanbrand text-white font-semibold' : 'text-slate-300 hover:bg-white/10 hover:text-white'}`;
  });
  const titles = {
    dashboard: 'Dashboard Utama',
    pesanan: 'Manajemen Pesanan',
    invoice: 'Manajemen Invoice',
    pelanggan: 'Manajemen Pelanggan',
    layanan: 'Manajemen Layanan & Harga',
    laporan: 'Laporan & Aktivitas Admin'
  };
  document.getElementById('admin-page-title').textContent = titles[view] || 'Admin';
  if (window.innerWidth < 1024) {
    document.getElementById('admin-sidebar').classList.add('-translate-x-full');
    document.getElementById('admin-sidebar-backdrop').classList.add('hidden');
  }
  renderAdminView();
}

function renderAdminView() {
  const main = document.getElementById('admin-main-content');
  if (currentAdminView === 'dashboard') renderAdminDashboard(main);
  else if (currentAdminView === 'pesanan') renderAdminOrders(main);
  else if (currentAdminView === 'invoice') renderAdminInvoices(main);
  else if (currentAdminView === 'pelanggan') renderAdminCustomers(main);
  else if (currentAdminView === 'layanan') renderAdminServices(main);
  else if (currentAdminView === 'laporan') renderAdminReports(main);
  lucide.createIcons();
}

function renderAdminDashboard(container) {
  const total = ORDERS.length;
  const baru = ORDERS.filter(o => o.orderStatus === 'Menunggu Verifikasi').length;
  const proses = ORDERS.filter(o => o.orderStatus === 'Dalam Pengerjaan').length;
  const review = ORDERS.filter(o => o.orderStatus === 'Menunggu Review').length;
  const selesai = ORDERS.filter(o => o.orderStatus === 'Selesai').length;
  const totalInvoiced = INVOICES.reduce((a, b) => a + b.total, 0);
  const totalPaid = INVOICES.reduce((a, b) => a + b.paidAmount, 0);
  const balance = totalInvoiced - totalPaid;

  container.innerHTML = `
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <div class="bg-white p-4 rounded-[12px] border border-borderbrand shadow-card">
        <span class="text-xs text-slatebrand">Total Pesanan</span>
        <p class="font-display font-bold text-2xl text-navy mt-1">${total}</p>
        <span class="text-[11px] text-amber-600 font-medium">${baru} perlu verifikasi</span>
      </div>
      <div class="bg-white p-4 rounded-[12px] border border-borderbrand shadow-card">
        <span class="text-xs text-slatebrand">Dalam Pengerjaan / Review</span>
        <p class="font-display font-bold text-2xl text-cyanbrand mt-1">${proses + review}</p>
        <span class="text-[11px] text-slatebrand">${selesai} pesanan selesai</span>
      </div>
      <div class="bg-white p-4 rounded-[12px] border border-borderbrand shadow-card">
        <span class="text-xs text-slatebrand">Pembayaran Diterima</span>
        <p class="font-display font-bold text-xl sm:text-2xl text-green-600 mt-1">${formatIDR(totalPaid)}</p>
        <span class="text-[11px] text-slatebrand">Dari nilai invoice ${formatIDR(totalInvoiced)}</span>
      </div>
      <div class="bg-white p-4 rounded-[12px] border border-borderbrand shadow-card">
        <span class="text-xs text-slatebrand">Saldo Belum Dibayar</span>
        <p class="font-display font-bold text-xl sm:text-2xl text-amber-600 mt-1">${formatIDR(balance)}</p>
        <span class="text-[11px] text-slatebrand">Piutang aktif</span>
      </div>
    </div>

    <div class="grid lg:grid-cols-12 gap-6">
      <div class="lg:col-span-7 bg-white p-5 rounded-[12px] border border-borderbrand shadow-card">
        <h3 class="font-display font-bold text-sm text-navy mb-3">Grafik Pesanan & Pembayaran Diterima</h3>
        <div class="relative h-64">
          <canvas id="chart-revenue"></canvas>
        </div>
      </div>
      <div class="lg:col-span-5 bg-white p-5 rounded-[12px] border border-borderbrand shadow-card">
        <h3 class="font-display font-bold text-sm text-navy mb-3">Distribusi Status Pesanan</h3>
        <div class="relative h-64">
          <canvas id="chart-status"></canvas>
        </div>
      </div>
    </div>

    <div class="bg-white rounded-[12px] border border-borderbrand shadow-card p-5">
      <div class="flex items-center justify-between mb-4">
        <h3 class="font-display font-bold text-base text-navy">Pesanan Terbaru</h3>
        <button type="button" onclick="navigateAdmin('pesanan')" class="text-xs font-semibold text-cyanbrand hover:underline">Kelola Semua</button>
      </div>
      <div class="space-y-3">
        ${ORDERS.slice(0, 4).map(o => `
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-3.5 rounded-[10px] bg-surface border border-borderbrand">
            <div>
              <div class="flex items-center gap-2">
                <span class="font-bold text-xs text-navy">${o.orderId}</span>
                <span class="text-xs text-slatebrand">&bull; ${o.customerName}</span>
              </div>
              <p class="text-sm font-medium text-navy mt-0.5">${o.serviceName}</p>
            </div>
            <div class="flex items-center gap-2">
              ${getStatusBadge(o.orderStatus)}
              <button type="button" onclick="openOrderDetailModal('${o.orderId}')" class="px-3 py-1.5 rounded-[8px] bg-white border border-borderbrand text-xs font-semibold text-navy hover:bg-cyanbrand-light">Detail</button>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;

  setTimeout(initAdminCharts, 50);
}

function initAdminCharts() {
  if (chartInstances.rev) chartInstances.rev.destroy();
  if (chartInstances.stat) chartInstances.stat.destroy();

  const revCtx = document.getElementById('chart-revenue');
  const statCtx = document.getElementById('chart-status');
  if (!revCtx || !statCtx) return;

  const revByDate = {};
  INVOICES.forEach(inv => {
    const d = String(inv.issuedAt || '').slice(0, 10) || 'Lainnya';
    revByDate[d] = (revByDate[d] || 0) + Number(inv.paidAmount || 0);
  });
  const revLabels = Object.keys(revByDate).length ? Object.keys(revByDate) : ['Belum ada'];
  const revData = Object.keys(revByDate).length ? Object.values(revByDate) : [0];

  chartInstances.rev = new Chart(revCtx, {
    type: 'bar',
    data: {
      labels: revLabels,
      datasets: [{
        label: 'Pembayaran Diterima (Rp)',
        data: revData,
        backgroundColor: '#20A4D6',
        borderRadius: 6
      }]
    },
    options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } } }
  });

  const statusCounts = {};
  ORDERS.forEach(o => { statusCounts[o.orderStatus] = (statusCounts[o.orderStatus] || 0) + 1; });
  chartInstances.stat = new Chart(statCtx, {
    type: 'doughnut',
    data: {
      labels: Object.keys(statusCounts),
      datasets: [{
        data: Object.values(statusCounts),
        backgroundColor: ['#142B4A', '#20A4D6', '#D97706', '#16A34A', '#64748B']
      }]
    },
    options: { responsive: true, maintainAspectRatio: false }
  });
}

function renderAdminOrders(container) {
  container.innerHTML = `
    <div class="bg-white rounded-[12px] border border-borderbrand shadow-card p-4 sm:p-5 space-y-4">
      <div class="flex flex-col sm:flex-row gap-3 justify-between">
        <input type="text" id="adm-order-search" oninput="filterAdminOrders()" placeholder="Cari kode pesanan atau nama pelanggan..." class="sm:w-72 px-3.5 py-2 rounded-[10px] border border-borderbrand text-sm" />
        <select id="adm-order-filter" onchange="filterAdminOrders()" class="px-3.5 py-2 rounded-[10px] border border-borderbrand text-sm bg-white">
          <option value="Semua">Semua Status</option>
          <option value="Menunggu Verifikasi">Menunggu Verifikasi</option>
          <option value="Diterima">Diterima</option>
          <option value="Dalam Pengerjaan">Dalam Pengerjaan</option>
          <option value="Menunggu Review">Menunggu Review</option>
          <option value="Selesai">Selesai</option>
        </select>
      </div>
      <div id="adm-orders-list"></div>
    </div>
  `;
  filterAdminOrders();
}

function filterAdminOrders() {
  const q = (document.getElementById('adm-order-search')?.value || '').toLowerCase();
  const st = document.getElementById('adm-order-filter')?.value || 'Semua';
  const filtered = ORDERS.filter(o => {
    const matchQ = o.orderId.toLowerCase().includes(q) || o.customerName.toLowerCase().includes(q) || o.serviceName.toLowerCase().includes(q);
    const matchS = st === 'Semua' || o.orderStatus === st;
    return matchQ && matchS;
  });

  const listEl = document.getElementById('adm-orders-list');
  listEl.innerHTML = `
    <!-- Desktop Table -->
    <div class="hidden md:block overflow-x-auto">
      <table class="w-full text-left text-sm">
        <thead class="bg-surface text-xs text-slatebrand uppercase">
          <tr>
            <th class="px-4 py-3">Kode</th>
            <th class="px-4 py-3">Pelanggan</th>
            <th class="px-4 py-3">Layanan</th>
            <th class="px-4 py-3">Deadline</th>
            <th class="px-4 py-3">Status</th>
            <th class="px-4 py-3">Pembayaran</th>
            <th class="px-4 py-3 text-right">Aksi</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-borderbrand">
          ${filtered.map(o => `
            <tr class="hover:bg-surface/60">
              <td class="px-4 py-3 font-bold text-navy">${o.orderId}</td>
              <td class="px-4 py-3">${o.customerName}</td>
              <td class="px-4 py-3 text-xs">${o.serviceName}</td>
              <td class="px-4 py-3 text-xs">${o.deadline.replace('T', ' ')}</td>
              <td class="px-4 py-3">${getStatusBadge(o.orderStatus)}</td>
              <td class="px-4 py-3">${getPaymentBadge(o.paymentStatus)}</td>
              <td class="px-4 py-3 text-right">
                <button type="button" onclick="openOrderDetailModal('${o.orderId}')" class="px-3 py-1.5 rounded-[8px] bg-navy text-white text-xs font-semibold hover:bg-navy-light">Kelola</button>
              </td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    </div>
    <!-- Mobile Cards -->
    <div class="md:hidden space-y-3">
      ${filtered.map(o => `
        <div class="p-4 rounded-[12px] border border-borderbrand bg-surface/50 space-y-2">
          <div class="flex justify-between items-center">
            <span class="font-bold text-sm text-navy">${o.orderId}</span>
            ${getStatusBadge(o.orderStatus)}
          </div>
          <p class="text-sm font-semibold text-navy">${o.customerName} &bull; ${o.serviceName}</p>
          <p class="text-xs text-slatebrand">Deadline: ${o.deadline.replace('T', ' ')}</p>
          <div class="flex items-center justify-between pt-2">
            ${getPaymentBadge(o.paymentStatus)}
            <button type="button" onclick="openOrderDetailModal('${o.orderId}')" class="px-3 py-1.5 rounded-[8px] bg-navy text-white text-xs font-semibold">Kelola</button>
          </div>
        </div>
      `).join('')}
    </div>
  `;
  lucide.createIcons();
}

function openOrderDetailModal(orderId) {
  const o = ORDERS.find(x => x.orderId === orderId);
  if (!o) return;
  const statuses = ['Menunggu Verifikasi', 'Menunggu Klarifikasi', 'Diterima', 'Dalam Pengerjaan', 'Menunggu Review', 'Menunggu Revisi', 'Selesai', 'Ditolak'];
  const payStatuses = ['Belum Ditagihkan', 'Menunggu Pembayaran', 'DP Diterima', 'Lunas'];

  openModal(`Detail Pesanan ${o.orderId}`, `
    <div class="space-y-4">
      <div class="grid sm:grid-cols-2 gap-3 bg-surface p-4 rounded-[10px] border border-borderbrand text-xs">
        <div><span class="text-slatebrand">Pelanggan:</span> <strong class="text-navy">${o.customerName}</strong> (${o.whatsapp})</div>
        <div><span class="text-slatebrand">Topik:</span> <strong class="text-navy">${o.title}</strong></div>
        <div><span class="text-slatebrand">Prediksi Awal:</span> <strong class="text-navy">${formatIDR(o.estimatedTotal)}</strong></div>
        <div><span class="text-slatebrand">Bukti Pembayaran:</span> ${o.proofFileId ? `<a href="https://drive.google.com/file/d/${o.proofFileId}/view" target="_blank" rel="noopener" class="font-bold text-green-600 underline">Lihat Bukti di Drive</a>` : '<span class="text-slatebrand">Belum diunggah</span>'}</div>
      </div>
      <div class="bg-surface p-3.5 rounded-[10px] border border-borderbrand space-y-2.5">
        <span class="text-xs font-semibold text-navy block">Rincian & Penyesuaian Harga Per Layanan</span>
        <div class="space-y-2">
          ${parseServiceItems(o.serviceName).map(it => `
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-white p-2.5 rounded-[8px] border border-borderbrand">
              <div class="text-xs">
                <span class="font-semibold text-navy">${it.name}</span>
                <span class="text-slatebrand ml-1">(${it.qty}x)</span>
              </div>
              <div class="flex items-center gap-1.5">
                <span class="text-[11px] text-slatebrand">Rp</span>
                <input type="number" min="0" data-item-name="${it.name}" data-item-qty="${it.qty}" value="${it.itemTotal}" oninput="recalcAdminFinalTotal()" class="adm-item-price w-28 px-2.5 py-1.5 rounded-[8px] border border-borderbrand text-xs font-semibold text-navy text-right" />
              </div>
            </div>
          `).join('')}
        </div>
        <div class="flex items-center justify-between pt-2 border-t border-borderbrand text-xs">
          <span class="font-semibold text-navy">Total Harga Final (Otomatis)</span>
          <span id="adm-det-final-display" class="font-display font-bold text-base text-cyanbrand">${formatIDR(o.finalTotal > 0 ? o.finalTotal : o.estimatedTotal)}</span>
        </div>
        <input type="hidden" id="adm-det-final" value="${o.finalTotal > 0 ? o.finalTotal : o.estimatedTotal}" />
      </div>
      <div class="text-xs"><span class="font-semibold text-navy">Deskripsi:</span> ${o.description}</div>
      <div class="grid sm:grid-cols-2 gap-3">
        <div>
          <label class="block text-xs font-semibold text-navy mb-1">Ubah Status Pengerjaan</label>
          <select id="adm-det-status" onchange="onAdminOrderStatusChange(this.value)" class="w-full px-3 py-2 rounded-[8px] border border-borderbrand text-xs bg-white">
            ${statuses.map(s => `<option value="${s}" ${o.orderStatus === s ? 'selected' : ''}>${s}</option>`).join('')}
          </select>
        </div>
        <div>
          <label class="block text-xs font-semibold text-navy mb-1">Status Pembayaran</label>
          <select id="adm-det-pay" onchange="onAdminPayStatusChange(this.value)" class="w-full px-3 py-2 rounded-[8px] border border-borderbrand text-xs bg-white">
            ${payStatuses.map(s => `<option value="${s}" ${o.paymentStatus === s ? 'selected' : ''}>${s}</option>`).join('')}
          </select>
        </div>
      </div>
      <div>
        <label class="block text-xs font-semibold text-navy mb-1">Jumlah Pembayaran Diterima (Rp)</label>
        <input type="number" min="0" id="adm-det-paid" value="${(INVOICES.find(i => i.orderId === o.orderId)?.paidAmount) ?? (o.paymentStatus === 'Lunas' ? (o.finalTotal || o.estimatedTotal) : 0)}" class="w-full px-3 py-2 rounded-[8px] border border-borderbrand text-xs font-semibold text-green-700" />
        <p class="text-[11px] text-slatebrand mt-1">Mengubah angka ini atau memilih status <strong>Lunas</strong> otomatis memperbarui kartu Pembayaran Diterima & Saldo Belum Dibayar.</p>
      </div>
      <div>
        <label class="block text-xs font-semibold text-navy mb-1">Catatan Terlihat Pelanggan</label>
        <input type="text" id="adm-det-cnote" value="${o.customerNote}" class="w-full px-3 py-2 rounded-[8px] border border-borderbrand text-xs" />
      </div>
      <div>
        <label class="block text-xs font-semibold text-navy mb-1">Link / ID Folder Hasil Google Drive (Muncul ke Pelanggan setelah Lunas)</label>
        <input type="text" id="adm-det-drive" value="${o.fileName === '-' ? '' : o.fileName}" placeholder="ID Folder atau Link Google Drive hasil" class="w-full px-3 py-2 rounded-[8px] border border-borderbrand text-xs" />
      </div>
      <div>
        <label class="block text-xs font-semibold text-navy mb-1">Catatan Internal Admin (Privat)</label>
        <input type="text" id="adm-det-inote" value="${o.internalNote}" class="w-full px-3 py-2 rounded-[8px] border border-borderbrand text-xs" />
      </div>
    </div>
  `, `
    <button type="button" onclick="createInvoiceForOrder('${o.orderId}')" class="px-3.5 py-2 rounded-[8px] border border-cyanbrand text-cyanbrand text-xs font-semibold hover:bg-cyanbrand-light">Terbitkan Invoice</button>
    <button type="button" onclick="saveOrderDetail('${o.orderId}')" class="px-4 py-2 rounded-[8px] bg-navy text-white text-xs font-semibold hover:bg-navy-light">Simpan Perubahan</button>
  `);
}

const DEFAULT_STATUS_NOTES = {
  'Menunggu Verifikasi': 'Permintaan pesanan diterima sistem. Menunggu verifikasi admin.',
  'Menunggu Klarifikasi': 'Admin memerlukan informasi atau dokumen tambahan terkait kebutuhan pesanan.',
  'Diterima': 'Pesanan disetujui oleh admin. Menunggu konfirmasi pembayaran / penjadwalan.',
  'Dalam Pengerjaan': 'Pesanan sedang dalam proses pendampingan dan pengerjaan oleh tim.',
  'Menunggu Review': 'Hasil pengerjaan telah selesai dan sedang dalam tahap pemeriksaan kualitas.',
  'Menunggu Revisi': 'Permintaan revisi sedang diproses sesuai kesepakatan.',
  'Selesai': 'Layanan telah selesai dikerjakan dan hasil final telah diserahkan.',
  'Ditolak': 'Mohon maaf, permintaan pesanan belum dapat diproses.',
  'Dibatalkan': 'Pesanan telah dibatalkan.'
};

function onAdminOrderStatusChange(status) {
  const noteEl = document.getElementById('adm-det-cnote');
  if (noteEl && DEFAULT_STATUS_NOTES[status]) {
    noteEl.value = DEFAULT_STATUS_NOTES[status];
  }
}

function formatDisplayTime(raw) {
  if (!raw) return '-';
  const d = new Date(raw);
  if (isNaN(d.getTime())) return String(raw);
  return d.toLocaleString('id-ID', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' }) + ' WIB';
}

function onAdminPayStatusChange(status) {
  const paidEl = document.getElementById('adm-det-paid');
  const finalEl = document.getElementById('adm-det-final');
  if (!paidEl || !finalEl) return;
  if (status === 'Lunas') paidEl.value = Number(finalEl.value || 0);
  else if (status === 'Belum Ditagihkan' || status === 'Menunggu Pembayaran') paidEl.value = 0;
}

function recalcAdminFinalTotal() {
  let sum = 0;
  document.querySelectorAll('.adm-item-price').forEach(inp => {
    sum += Math.max(0, Number(inp.value || 0));
  });
  const hiddenEl = document.getElementById('adm-det-final');
  const dispEl = document.getElementById('adm-det-final-display');
  if (hiddenEl) hiddenEl.value = sum;
  if (dispEl) dispEl.textContent = formatIDR(sum);
}

async function saveOrderDetail(orderId) {
  const o = ORDERS.find(x => x.orderId === orderId);
  if (!o) return;
  const newStatus = document.getElementById('adm-det-status').value;
  const newPay = document.getElementById('adm-det-pay').value;
  recalcAdminFinalTotal();
  const itemInputs = Array.from(document.querySelectorAll('.adm-item-price'));
  const updatedServiceName = itemInputs.length
    ? itemInputs.map(inp => `${inp.dataset.itemName} (${inp.dataset.itemQty}x @${Math.max(0, Number(inp.value || 0))})`).join(', ')
    : o.serviceName;
  const newFinal = Number(document.getElementById('adm-det-final')?.value || o.estimatedTotal || 0);
  const newPaid = Math.min(newFinal, Math.max(0, Number(document.getElementById('adm-det-paid')?.value || 0)));
  const cnote = document.getElementById('adm-det-cnote').value;
  const inote = document.getElementById('adm-det-inote').value;
  const dlink = document.getElementById('adm-det-drive')?.value.trim() || o.fileName;
  const nowStr = new Date().toISOString().slice(0, 16).replace('T', ' ');

  if (IS_LIVE_API) {
    showLoading('Menyimpan perubahan ke Google Sheets...');
    try {
      const res = await apiPost({
        action: 'adminUpdateOrderStatus',
        token: getAdminToken(),
        orderId: o.orderId,
        orderStatus: newStatus,
        paymentStatus: newPay,
        finalTotal: newFinal,
        paidAmount: newPaid,
        serviceName: updatedServiceName,
        customerNote: cnote,
        deliverableLink: dlink,
        internalNote: inote
      });
      if (!res.ok) { showToast(res.error || 'Gagal menyimpan perubahan ke Google Sheets.', 'error'); return; }
    } catch (err) {
      showToast(err.message, 'error');
      return;
    } finally {
      hideLoading();
    }
  }
  o.serviceName = updatedServiceName;

  if (o.orderStatus !== newStatus) {
    o.timeline.push({ time: nowStr, status: newStatus, note: cnote || 'Status diperbarui oleh admin.' });
    ACTIVITY_LOGS.unshift({ time: nowStr, actor: 'Admin', action: 'Ubah Status', target: o.orderId, detail: `${o.orderStatus} -> ${newStatus}` });
  }
  o.orderStatus = newStatus;
  o.paymentStatus = newPay;
  o.finalTotal = newFinal;
  const invMatch = INVOICES.find(i => i.orderId === o.orderId);
  if (invMatch) {
    invMatch.paidAmount = newPaid;
    invMatch.status = (invMatch.total - newPaid <= 0 && invMatch.total > 0) ? 'Lunas' : 'Terbit';
  }
  o.customerNote = cnote;
  o.fileName = dlink;
  o.internalNote = inote;
  closeModal();
  renderAdminView();
  showToast(`Pesanan ${o.orderId} berhasil diperbarui.`, 'success');
}

async function createInvoiceForOrder(orderId) {
  const o = ORDERS.find(x => x.orderId === orderId);
  if (!o) return;

  // Jika modal detail terbuka, ambil harga per item terbaru
  const itemInputs = Array.from(document.querySelectorAll('.adm-item-price'));
  if (itemInputs.length) {
    recalcAdminFinalTotal();
    o.serviceName = itemInputs.map(inp => `${inp.dataset.itemName} (${inp.dataset.itemQty}x @${Math.max(0, Number(inp.value || 0))})`).join(', ');
    o.finalTotal = Number(document.getElementById('adm-det-final')?.value || o.estimatedTotal || 0);
  }

  const total = o.finalTotal > 0 ? o.finalTotal : o.estimatedTotal;
  const existing = INVOICES.find(i => i.orderId === orderId);
  if (existing && existing.total === total) {
    openInvoicePreviewModal(existing.invoiceId);
    return;
  }

  let invId = existing ? existing.invoiceId : `INV-2026-00${INVOICES.length + 1}`;

  if (IS_LIVE_API) {
    showLoading(existing ? 'Memperbarui nominal invoice...' : 'Menerbitkan invoice ke Google Sheets...');
    try {
      if (itemInputs.length) {
        await apiPost({
          action: 'adminUpdateOrderStatus',
          token: getAdminToken(),
          orderId: o.orderId,
          finalTotal: total,
          serviceName: o.serviceName
        });
      }
      const res = await apiPost({
        action: 'adminCreateInvoice',
        token: getAdminToken(),
        orderId: o.orderId,
        subtotal: total,
        discount: 0,
        additionalFee: 0,
        dueAt: (o.deadline || '').slice(0, 10),
        notes: 'Invoice diterbitkan dari Dashboard Admin'
      });
      if (!res.ok) { showToast(res.error || 'Gagal menyimpan invoice ke Google Sheets.', 'error'); return; }
      invId = res.invoiceId;
    } catch (err) {
      showToast(err.message, 'error');
      return;
    } finally {
      hideLoading();
    }
  }

  if (existing) {
    existing.subtotal = total;
    existing.total = total;
    openInvoicePreviewModal(existing.invoiceId);
    showToast(`Nominal ${existing.invoiceId} diperbarui menjadi ${formatIDR(total)}.`, 'success');
    return;
  }

  INVOICES.unshift({
    invoiceId: invId,
    orderId: o.orderId,
    customerName: o.customerName,
    issuedAt: new Date().toISOString().slice(0, 10),
    dueAt: (o.deadline || '').slice(0, 10),
    subtotal: total,
    discount: 0,
    total: total,
    paidAmount: 0,
    status: 'Terbit'
  });
  o.paymentStatus = 'Menunggu Pembayaran';
  ACTIVITY_LOGS.unshift({ time: new Date().toISOString().slice(0, 16).replace('T', ' '), actor: 'Admin', action: 'Terbitkan Invoice', target: invId, detail: `Untuk pesanan ${o.orderId}` });
  openInvoicePreviewModal(invId);
  showToast(`Invoice ${invId} diterbitkan.`, 'success');
}

function renderAdminInvoices(container) {
  container.innerHTML = `
    <div class="bg-white rounded-[12px] border border-borderbrand shadow-card p-5 space-y-4">
      <h3 class="font-display font-bold text-base text-navy">Daftar Invoice</h3>
      <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        ${INVOICES.map(inv => `
          <div class="p-4 rounded-[12px] border border-borderbrand bg-surface/50 space-y-2">
            <div class="flex items-center justify-between">
              <span class="font-bold text-sm text-navy">${inv.invoiceId}</span>
              <span class="text-xs px-2.5 py-0.5 rounded-full font-semibold ${inv.status === 'Lunas' ? 'bg-green-50 text-green-700' : 'bg-amber-50 text-amber-700'}">${inv.status}</span>
            </div>
            <p class="text-xs text-slatebrand">Pesanan: <strong>${inv.orderId}</strong> &bull; ${inv.customerName}</p>
            <p class="font-display font-bold text-base text-navy">${formatIDR(inv.total)}</p>
            <p class="text-xs text-slatebrand">Sisa tagihan: ${formatIDR(inv.total - inv.paidAmount)}</p>
            <button type="button" onclick="openInvoicePreviewModal('${inv.invoiceId}')" class="w-full mt-2 py-2 rounded-[8px] bg-white border border-borderbrand text-xs font-semibold text-navy hover:bg-cyanbrand-light transition">Pratinjau Invoice</button>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

function terbilangIDR(angka) {
  const n = Math.floor(Math.abs(Number(angka || 0)));
  if (n === 0) return 'Nol Rupiah';
  const satuan = ['', 'Satu', 'Dua', 'Tiga', 'Empat', 'Lima', 'Enam', 'Tujuh', 'Delapan', 'Sembilan', 'Sepuluh', 'Sebelas'];
  function convert(x) {
    if (x < 12) return satuan[x];
    if (x < 20) return convert(x - 10) + ' Belas';
    if (x < 100) return convert(Math.floor(x / 10)) + ' Puluh' + (x % 10 ? ' ' + convert(x % 10) : '');
    if (x < 200) return 'Seratus' + (x - 100 ? ' ' + convert(x - 100) : '');
    if (x < 1000) return convert(Math.floor(x / 100)) + ' Ratus' + (x % 100 ? ' ' + convert(x % 100) : '');
    if (x < 2000) return 'Seribu' + (x - 1000 ? ' ' + convert(x - 1000) : '');
    if (x < 1000000) return convert(Math.floor(x / 1000)) + ' Ribu' + (x % 1000 ? ' ' + convert(x % 1000) : '');
    if (x < 1000000000) return convert(Math.floor(x / 1000000)) + ' Juta' + (x % 1000000 ? ' ' + convert(x % 1000000) : '');
    return convert(Math.floor(x / 1000000000)) + ' Miliar' + (x % 1000000000 ? ' ' + convert(x % 1000000000) : '');
  }
  return convert(n).replace(/\s+/g, ' ').trim() + ' Rupiah';
}

function openInvoicePreviewModal(invoiceId) {
  const inv = INVOICES.find(i => i.invoiceId === invoiceId);
  if (!inv) return;
  const ord = ORDERS.find(x => x.orderId === inv.orderId) || {};
  const items = parseServiceItems(ord.serviceName || '');
  const custWa = ord.whatsapp || '-';
  const custEmail = ord.email || '-';
  const issuedDate = String(inv.issuedAt || '').slice(0, 10) || '-';
  const dueDate = String(inv.dueAt || ord.deadline || '').slice(0, 10) || '-';
  const remaining = Math.max(0, Number(inv.total || 0) - Number(inv.paidAmount || 0));

  openModal(`Pratinjau ${inv.invoiceId}`, `
    <div id="print-invoice-area" class="bg-white rounded-[12px] overflow-hidden border border-borderbrand text-navy-text">
      <!-- Header Navy Diagonal -->
      <div class="relative overflow-hidden bg-[#0B2559] text-white px-6 py-5 flex items-center justify-between">
        <div class="absolute right-0 top-0 bottom-0 w-1/2 bg-[#041845] -skew-x-12 translate-x-6"></div>
        <div class="relative z-10 flex items-center gap-3">
          <div class="w-10 h-10 rounded-[10px] bg-white/15 border border-white/25 flex items-center justify-center">
            <svg class="w-5 h-5 text-[#20A4D6]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
              <path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/>
            </svg>
          </div>
          <div>
            <span class="font-display font-extrabold text-lg tracking-wide block leading-tight">KERJAINAJA</span>
            <span class="text-[10px] tracking-wider uppercase text-slate-300">Pendampingan Akademik Etis</span>
          </div>
        </div>
        <div class="relative z-10 font-display font-extrabold text-2xl sm:text-3xl tracking-wider">INVOICE</div>
      </div>
      <!-- Aksen Strip Biru -->
      <div class="flex items-center gap-2 pt-2 pr-6">
        <div class="h-4 w-44 rounded-r-full bg-gradient-to-r from-[#041845] to-[#0E4A86] flex items-center justify-end pr-4 gap-1">
          <span class="w-1 h-2.5 bg-white/80 -skew-x-12"></span>
          <span class="w-1 h-2.5 bg-white/80 -skew-x-12"></span>
          <span class="w-1 h-2.5 bg-white/80 -skew-x-12"></span>
          <span class="w-1 h-2.5 bg-white/80 -skew-x-12"></span>
          <span class="w-1 h-2.5 bg-white/80 -skew-x-12"></span>
        </div>
      </div>

      <div class="p-5 sm:p-6 space-y-5">
        <!-- Ditagihkan Kepada & Info Invoice -->
        <div class="flex flex-col sm:flex-row justify-between gap-4">
          <div class="space-y-1">
            <span class="text-[10px] font-bold uppercase tracking-wider text-slatebrand block">DITAGIHKAN KEPADA</span>
            <h4 class="font-display font-extrabold text-base text-[#0B2559] uppercase">${inv.customerName}</h4>
            <p class="text-xs text-slatebrand">No. WhatsApp: <strong class="text-navy">${custWa}</strong></p>
            <p class="text-xs text-slatebrand">Email: <strong class="text-navy">${custEmail}</strong></p>
          </div>
          <div class="text-xs sm:text-right space-y-1">
            <p><span class="text-slatebrand">No. Invoice:</span> <strong class="text-[#0B2559]">${inv.invoiceId}</strong></p>
            <p><span class="text-slatebrand">Kode Pesanan:</span> <strong class="text-[#0B2559]">${inv.orderId}</strong></p>
            <p><span class="text-slatebrand">Tanggal Terbit:</span> <strong class="text-[#0B2559]">${issuedDate}</strong></p>
          </div>
        </div>

        <!-- Tabel Rincian Layanan -->
        <div class="overflow-x-auto rounded-[8px] border border-slate-300">
          <table class="w-full text-xs border-collapse">
            <thead>
              <tr class="bg-gradient-to-r from-[#041845] to-[#0E4A86] text-white">
                <th class="text-left px-3 py-2.5 font-semibold">DESKRIPSI LAYANAN</th>
                <th class="text-right px-3 py-2.5 font-semibold">HARGA SATUAN</th>
                <th class="text-center px-2.5 py-2.5 font-semibold">JML</th>
                <th class="text-right px-3 py-2.5 font-semibold">TOTAL</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-200 bg-white">
              ${items.length ? items.map(it => {
                const unitP = it.qty > 0 ? Math.round(it.itemTotal / it.qty) : it.itemTotal;
                return `
                  <tr>
                    <td class="px-3 py-2.5 font-medium text-navy">${it.name}</td>
                    <td class="px-3 py-2.5 text-right text-slatebrand whitespace-nowrap">${formatIDR(unitP)}</td>
                    <td class="px-2.5 py-2.5 text-center text-navy">${it.qty}</td>
                    <td class="px-3 py-2.5 text-right font-semibold text-navy whitespace-nowrap">${formatIDR(it.itemTotal)}</td>
                  </tr>
                `;
              }).join('') : `
                <tr>
                  <td class="px-3 py-2.5 font-medium text-navy">Layanan Akademik (${inv.orderId})</td>
                  <td class="px-3 py-2.5 text-right text-slatebrand">${formatIDR(inv.total)}</td>
                  <td class="px-2.5 py-2.5 text-center text-navy">1</td>
                  <td class="px-3 py-2.5 text-right font-semibold text-navy">${formatIDR(inv.total)}</td>
                </tr>
              `}
            </tbody>
          </table>
        </div>

        <!-- Bar Total Tagihan & Terbilang -->
        <div class="space-y-2">
          <div class="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
            <div class="px-5 py-2 rounded-full bg-gradient-to-r from-[#041845] to-[#0E4A86] text-white text-xs font-bold text-center shrink-0">
              Total Tagihan
            </div>
            <div class="flex-1 px-5 py-2 rounded-full bg-gradient-to-r from-[#041845] to-[#0E4A86] text-white text-sm font-extrabold flex items-center justify-between">
              <span class="text-[11px] font-medium text-slate-200">Status: ${inv.status}</span>
              <span>${formatIDR(inv.total)}</span>
            </div>
          </div>
          <div class="bg-surface rounded-[8px] px-3.5 py-2 border border-borderbrand text-[11px] text-navy flex flex-col sm:flex-row sm:items-center justify-between gap-1">
            <span><strong>Terbilang:</strong> <em>${terbilangIDR(inv.total)}</em></span>
            <span class="text-slatebrand">Dibayar: <strong class="text-green-700">${formatIDR(inv.paidAmount)}</strong> &bull; Sisa: <strong class="text-navy">${formatIDR(remaining)}</strong></span>
          </div>
        </div>

        <!-- Footer Garis Atas-Bawah & Tanda Tangan -->
        <div class="border-t-2 border-b-2 border-[#0B2559] py-3 flex flex-col sm:flex-row justify-between gap-2 text-[11px] text-slatebrand">
          <div>
            <p><strong class="text-navy">Metode Pembayaran:</strong> QRIS</p>
            <p><strong class="text-navy">Jatuh Tempo:</strong> ${dueDate}</p>
          </div>
          <div class="sm:text-right">
            <p>Pembayaran merupakan persetujuan atas</p>
            <p>layanan yang tertera di atas.</p>
          </div>
        </div>

        <div class="pt-1 flex justify-end">
          <div class="text-right text-xs text-navy">
            <p>Ttd,</p>
            <div class="h-8"></div>
            <p class="font-bold">Admin KerjainAja</p>
          </div>
        </div>
      </div>
    </div>
  `, `
    <button type="button" onclick="closeModal()" class="px-4 py-2 rounded-[10px] border border-borderbrand text-xs font-semibold text-navy">Tutup</button>
    <button type="button" onclick="window.print()" class="inline-flex items-center gap-1.5 px-4 py-2 rounded-[10px] bg-navy hover:bg-navy-light text-white text-xs font-semibold"><i data-lucide="printer" class="w-3.5 h-3.5"></i> Cetak / Simpan PDF</button>
  `);
}

function renderAdminCustomers(container) {
  const map = {};
  ORDERS.forEach(o => {
    if (!map[o.whatsapp]) map[o.whatsapp] = { name: o.customerName, wa: o.whatsapp, email: o.email || '-', count: 0, last: o.createdAt };
    map[o.whatsapp].count++;
  });
  const list = Object.values(map);
  container.innerHTML = `
    <div class="bg-white rounded-[12px] border border-borderbrand shadow-card p-5 space-y-4">
      <h3 class="font-display font-bold text-base text-navy">Daftar Pelanggan (${list.length})</h3>
      <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        ${list.map(c => `
          <div class="p-4 rounded-[12px] border border-borderbrand bg-surface/50 space-y-1.5">
            <h4 class="font-semibold text-sm text-navy">${c.name}</h4>
            <p class="text-xs text-slatebrand">WA: ${c.wa}</p>
            <p class="text-xs text-slatebrand">Email: ${c.email}</p>
            <p class="text-xs font-semibold text-cyanbrand pt-1">${c.count} Pesanan &bull; Terakhir ${c.last.slice(0, 10)}</p>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

function renderAdminServices(container) {
  container.innerHTML = `
    <div class="bg-white rounded-[12px] border border-borderbrand shadow-card p-5 space-y-4">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h3 class="font-display font-bold text-base text-navy">Manajemen Layanan & Harga</h3>
          <p class="text-xs text-slatebrand">Tambah, edit, aktifkan/nonaktifkan, atau hapus layanan. Perubahan langsung sinkron ke Google Sheets.</p>
        </div>
        <button type="button" onclick="openServiceFormModal()" class="inline-flex items-center gap-1.5 px-4 py-2 rounded-[10px] bg-navy hover:bg-navy-light text-white text-xs font-semibold transition shrink-0">
          <i data-lucide="plus" class="w-4 h-4"></i> Tambah Layanan
        </button>
      </div>
      <div class="space-y-3">
        ${SERVICES.map(s => `
          <div class="p-4 rounded-[12px] border border-borderbrand flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <span class="text-[11px] font-semibold text-cyanbrand">${s.category}</span>
              <h4 class="font-semibold text-sm text-navy">${s.name}</h4>
              <p class="text-xs text-slatebrand">${formatIDR(s.basePrice)} / ${s.unit} &bull; Estimasi ${s.duration}</p>
            </div>
            <div class="flex flex-wrap items-center gap-2">
              <button type="button" onclick="openServiceFormModal('${s.id}')" class="px-3 py-1.5 rounded-[8px] text-xs font-semibold border border-borderbrand text-navy hover:bg-surface">Edit</button>
              <button type="button" onclick="toggleServiceActive('${s.id}')" class="px-3 py-1.5 rounded-[8px] text-xs font-semibold border ${s.active ? 'bg-green-50 text-green-700 border-green-200' : 'bg-slate-100 text-slate-600 border-slate-200'}">
                ${s.active ? 'Aktif' : 'Nonaktif'}
              </button>
              <button type="button" onclick="confirmDeleteService('${s.id}')" class="px-3 py-1.5 rounded-[8px] text-xs font-semibold border border-red-200 bg-red-50 text-red-700 hover:bg-red-100">Hapus</button>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

function openServiceFormModal(serviceId = '') {
  const s = serviceId ? SERVICES.find(x => x.id === serviceId) : null;
  openModal(s ? `Edit Layanan (${s.id})` : 'Tambah Layanan Baru', `
    <div class="space-y-3">
      <div>
        <label class="block text-xs font-semibold text-navy mb-1">Kategori *</label>
        <input type="text" id="srv-cat" value="${s ? s.category : ''}" placeholder="Contoh: Konsultasi Akademik" class="w-full px-3 py-2 rounded-[8px] border border-borderbrand text-xs" />
      </div>
      <div>
        <label class="block text-xs font-semibold text-navy mb-1">Nama Layanan *</label>
        <input type="text" id="srv-name" value="${s ? s.name : ''}" placeholder="Nama layanan" class="w-full px-3 py-2 rounded-[8px] border border-borderbrand text-xs" />
      </div>
      <div>
        <label class="block text-xs font-semibold text-navy mb-1">Deskripsi *</label>
        <textarea id="srv-desc" rows="2" placeholder="Deskripsi singkat layanan" class="w-full px-3 py-2 rounded-[8px] border border-borderbrand text-xs">${s ? s.desc : ''}</textarea>
      </div>
      <div class="grid sm:grid-cols-3 gap-3">
        <div>
          <label class="block text-xs font-semibold text-navy mb-1">Satuan *</label>
          <input type="text" id="srv-unit" value="${s ? s.unit : 'per dokumen'}" class="w-full px-3 py-2 rounded-[8px] border border-borderbrand text-xs" />
        </div>
        <div>
          <label class="block text-xs font-semibold text-navy mb-1">Harga Dasar (Rp) *</label>
          <input type="number" min="0" id="srv-price" value="${s ? s.basePrice : 50000}" class="w-full px-3 py-2 rounded-[8px] border border-borderbrand text-xs" />
        </div>
        <div>
          <label class="block text-xs font-semibold text-navy mb-1">Estimasi Waktu *</label>
          <input type="text" id="srv-dur" value="${s ? s.duration : '1-2 Hari'}" class="w-full px-3 py-2 rounded-[8px] border border-borderbrand text-xs" />
        </div>
      </div>
    </div>
  `, `
    <button type="button" onclick="closeModal()" class="px-4 py-2 rounded-[8px] border border-borderbrand text-xs font-semibold text-navy">Batal</button>
    <button type="button" onclick="saveServiceCrud('${serviceId}')" class="px-4 py-2 rounded-[8px] bg-navy text-white text-xs font-semibold">Simpan Layanan</button>
  `);
}

async function saveServiceCrud(serviceId) {
  const category = document.getElementById('srv-cat').value.trim();
  const name = document.getElementById('srv-name').value.trim();
  const desc = document.getElementById('srv-desc').value.trim();
  const unit = document.getElementById('srv-unit').value.trim();
  const basePrice = Number(document.getElementById('srv-price').value || 0);
  const duration = document.getElementById('srv-dur').value.trim();
  if (!category || !name || !desc || !unit || !duration) {
    showToast('Semua kolom layanan wajib diisi.', 'error');
    return;
  }

  let savedId = serviceId;
  if (IS_LIVE_API) {
    showLoading('Menyimpan layanan ke Google Sheets...');
    try {
      const res = await apiPost({
        action: 'adminSaveService',
        token: getAdminToken(),
        serviceId: serviceId || '',
        category, name, desc, unit, basePrice, duration
      });
      if (!res.ok) { showToast(res.error || 'Gagal menyimpan layanan.', 'error'); return; }
      savedId = res.serviceId;
    } catch (err) {
      showToast(err.message, 'error');
      return;
    } finally {
      hideLoading();
    }
  } else if (!savedId) {
    savedId = 'SRV-' + String(SERVICES.length + 1).padStart(2, '0');
  }

  const existing = SERVICES.find(x => x.id === savedId);
  if (existing) {
    Object.assign(existing, { category, name, desc, unit, basePrice, duration });
  } else {
    SERVICES.push({ id: savedId, category, name, desc, unit, basePrice, duration, active: true });
  }
  closeModal();
  renderAdminView();
  showToast(`Layanan "${name}" berhasil disimpan.`, 'success');
}

function confirmDeleteService(serviceId) {
  const s = SERVICES.find(x => x.id === serviceId);
  if (!s) return;
  openModal('Hapus Layanan', `
    <p class="text-sm text-navy">Yakin ingin menghapus layanan <strong>${s.name}</strong> dari daftar?</p>
  `, `
    <button type="button" onclick="closeModal()" class="px-4 py-2 rounded-[8px] border border-borderbrand text-xs font-semibold text-navy">Batal</button>
    <button type="button" onclick="deleteServiceCrud('${serviceId}')" class="px-4 py-2 rounded-[8px] bg-red-600 text-white text-xs font-semibold">Ya, Hapus</button>
  `);
}

async function deleteServiceCrud(serviceId) {
  if (IS_LIVE_API) {
    showLoading('Menghapus layanan dari Google Sheets...');
    try {
      const res = await apiPost({ action: 'adminDeleteService', token: getAdminToken(), serviceId });
      if (!res.ok) { showToast(res.error || 'Gagal menghapus layanan.', 'error'); return; }
    } catch (err) {
      showToast(err.message, 'error');
      return;
    } finally {
      hideLoading();
    }
  }
  const idx = SERVICES.findIndex(x => x.id === serviceId);
  if (idx >= 0) SERVICES.splice(idx, 1);
  closeModal();
  renderAdminView();
  showToast('Layanan berhasil dihapus.', 'success');
}

async function toggleServiceActive(id) {
  const s = SERVICES.find(x => x.id === id);
  if (!s) return;
  if (IS_LIVE_API) {
    showLoading('Memperbarui status layanan...');
    try {
      const res = await apiPost({ action: 'adminToggleService', token: getAdminToken(), serviceId: id });
      if (!res.ok) { showToast(res.error || 'Gagal memperbarui layanan di Google Sheets.', 'error'); return; }
      s.active = res.active;
    } catch (err) {
      showToast(err.message, 'error');
      return;
    } finally {
      hideLoading();
    }
  } else {
    s.active = !s.active;
  }
  renderAdminView();
  showToast(`Layanan "${s.name}" ${s.active ? 'diaktifkan' : 'dinonaktifkan'}.`, 'info');
}

function renderAdminReports(container) {
  container.innerHTML = `
    <div class="space-y-6">
      <div class="bg-white rounded-[12px] border border-borderbrand shadow-card p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 class="font-display font-bold text-base text-navy">Ekspor Laporan Pesanan</h3>
          <p class="text-xs text-slatebrand">Unduh data pesanan aktual dalam format CSV untuk arsip atau audit.</p>
        </div>
        <button type="button" onclick="exportOrdersCSV()" class="inline-flex items-center gap-2 px-4 py-2.5 rounded-[10px] bg-navy text-white text-xs font-semibold hover:bg-navy-light transition">
          <i data-lucide="download" class="w-4 h-4"></i>
          Ekspor CSV
        </button>
      </div>
      <div class="bg-white rounded-[12px] border border-borderbrand shadow-card p-5 space-y-3">
        <h3 class="font-display font-bold text-base text-navy">Log Aktivitas Admin</h3>
        <div class="divide-y divide-borderbrand">
          ${ACTIVITY_LOGS.map(l => `
            <div class="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-xs">
              <div>
                <strong class="text-navy">${l.action}</strong> &bull; <span class="text-cyanbrand font-semibold">${l.target}</span>
                <p class="text-slatebrand">${l.detail}</p>
              </div>
              <span class="text-slatebrand">${l.time} (${l.actor})</span>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;
}

function exportOrdersCSV() {
  const header = ['OrderID', 'Pelanggan', 'Layanan', 'Deadline', 'StatusPengerjaan', 'StatusPembayaran', 'Estimasi'];
  const rows = ORDERS.map(o => [o.orderId, `"${o.customerName}"`, `"${o.serviceName}"`, o.deadline, o.orderStatus, o.paymentStatus, o.estimatedTotal].join(','));
  const csv = [header.join(','), ...rows].join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'laporan_pesanan_kerjainaja.csv';
  a.click();
  URL.revokeObjectURL(url);
  showToast('Laporan CSV berhasil diunduh.', 'success');
}

// ================= INIT =================
window.addEventListener('DOMContentLoaded', async () => {
  const page = document.body.dataset.page || 'home';
  if (IS_LIVE_API && page !== 'admin') {
    try {
      const res = await apiGet({ action: 'getServices' });
      if (res.ok && Array.isArray(res.services) && res.services.length) {
        SERVICES.length = 0;
        res.services.forEach(s => SERVICES.push({
          id: s.service_id, category: s.category, name: s.name, desc: s.description,
          unit: s.unit, basePrice: Number(s.base_price || 0), duration: s.estimated_duration, active: true
        }));
      }
    } catch (err) { console.warn('Menggunakan data layanan bawaan:', err); }
  }
  const params = new URLSearchParams(window.location.search);

  if (page === 'home') {
    renderHomeContent();
  } else if (page === 'harga') {
    renderPriceList();
  } else if (page === 'pesan') {
    const pre = params.get('service');
    if (pre && SERVICES.some(s => s.id === pre)) {
      orderDraft.items = [{ serviceId: pre, quantity: 1 }];
    }
    renderOrderStep();
  } else if (page === 'cek-status') {
    const qCode = params.get('code');
    const qWa = params.get('wa');
    if (qCode && qWa) {
      quickFillTrack(qCode, qWa);
    }
  } else if (page === 'login') {
    const sess = getValidAdminSession();
    if (sess) {
      window.location.href = 'admin.html';
      return;
    }
  } else if (page === 'admin') {
    const sess = getValidAdminSession();
    if (!sess) {
      window.location.href = 'login.html';
      return;
    }
    try {
      const savedView = localStorage.getItem('kerjainaja_admin_view');
      if (savedView) currentAdminView = savedView;
    } catch (e) {}
    setAdminToken(sess.token);
    isAdminLoggedIn = true;
    openAdminPortal();
    if (IS_LIVE_API) {
      const ok = await loadAdminDashboardLive(sess.token, false);
      if (ok) {
        renderAdminView();
        startAdminAutoPoll();
      } else {
        logoutAdmin();
      }
    }
  }
  lucide.createIcons();
});