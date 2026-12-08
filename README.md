# KerjainAja — Paket Website Multi-Halaman & Google Apps Script

## Struktur File
- `index.html` — Beranda
- `harga.html` — Daftar Harga & Filter Layanan
- `pesan.html` — Pemesanan Multi-Step (bisa pilih > 1 layanan)
- `cek-status.html` — Cek Status Pesanan (dengan reset otomatis)
- `kontak.html` — Hubungi Kami
- `admin.html` — Login & Dashboard Admin
- `css/styles.css` — Stylesheet bersama
- `js/api.js` — Konfigurasi URL Google Apps Script (`APPS_SCRIPT_URL`)
- `js/app.js` — Logika interaktif seluruh halaman
- `assets/hero-student.jpg` — Ilustrasi halaman beranda
- `apps-script/Code.gs` — Backend Google Apps Script untuk Google Sheets & Drive

## Cara Pasang
1. Tempel `apps-script/Code.gs` ke **Extensions -> Apps Script** di Google Sheets, jalankan `setupSpreadsheetAndDrive()` satu kali, isi `ADMIN_USERNAME` (`KerjainAja`) & `ADMIN_PASSWORD_HASH` di **Script Properties**, lalu Deploy sebagai **Web app**.
2. Buka `js/api.js`, ganti `APPS_SCRIPT_URL` dengan URL `/exec` hasil deploy Anda.
3. Upload semua file HTML, `css/`, `js/`, dan `assets/` ke repository GitHub Pages, lalu aktifkan **Settings -> Pages** pada branch `main` (`/ root`).
