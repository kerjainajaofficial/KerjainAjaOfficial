// ================= KONFIGURASI GOOGLE APPS SCRIPT =================
    // Ganti URL di bawah ini dengan URL Web App (/exec) dari Google Apps Script Anda:
    const APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbx4somAm6jL4Tkr-S3yDxkS-fIHpPLanhbiKqwNmYWQ3wFNV3SPzwJSWWwto8FwkTkF/exec';
    const IS_LIVE_API = APPS_SCRIPT_URL.startsWith('https://script.google.com/');

    async function apiGet(params) {
      const url = new URL(APPS_SCRIPT_URL);
      Object.keys(params).forEach(k => url.searchParams.append(k, params[k]));
      const res = await fetch(url.toString(), { method: 'GET' });
      if (!res.ok) throw new Error('Gagal terhubung ke Apps Script.');
      return res.json();
    }

    async function apiPost(payload) {
      const res = await fetch(APPS_SCRIPT_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(payload)
      });
      if (!res.ok) throw new Error('Gagal mengirim data ke Apps Script.');
      return res.json();
    }

    function getAdminToken() {
      try { return sessionStorage.getItem('kerjainaja_admin_token') || ''; } catch (e) { return ''; }
    }
    function setAdminToken(tok) {
      try { tok ? sessionStorage.setItem('kerjainaja_admin_token', tok) : sessionStorage.removeItem('kerjainaja_admin_token'); } catch (e) {}
    }
