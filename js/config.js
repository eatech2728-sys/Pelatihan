/* Pengaturan utama. Ganti URL Web App di bawah ini setelah deploy Code.gs. */
// =====================================================================
// GANTI URL INI dengan URL Web App hasil Deploy dari Code.gs Anda.
// =====================================================================
const WEB_APP_URL = "https://script.google.com/macros/s/AKfycbwGetoopW0DO13STlVhEVxv8rgBGIBogI8APgayS11JgCaKnedlfgZ_aO4hIWv8CUif/exec";

// =====================================================================
// KONTAK PANITIA PELATIHAN — satu tempat untuk mengganti nomor WhatsApp.
// wa     = format internasional tanpa + (contoh 6281234567890)
// tampil = tulisan yang dilihat pengunjung
// Dipakai di menu (index.html) dan formulir (daftar.html). NOMOR DI BAWAH
// MASIH NOMOR CONTOH dari halaman lama: ganti dengan nomor panitia yang asli.
// =====================================================================
const KONTAK_PANITIA = { wa: "6281234567890", tampil: "0812-3456-7890" };
function terapkanKontakPanitia() {
  document.querySelectorAll('[data-wa-panitia]').forEach(a => {
    a.href = 'https://wa.me/' + KONTAK_PANITIA.wa;
  });
  document.querySelectorAll('[data-wa-teks]').forEach(e => { e.textContent = KONTAK_PANITIA.tampil; });
}
