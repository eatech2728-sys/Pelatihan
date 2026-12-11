// ==============================================================
// Daftar layanan di menu Pelatihan (index.html).
// Menambah layanan baru = tambah SATU objek { ... } di grup yang sesuai.
//   judul, ket   teks ubin          href   tujuan (halaman/alamat)
//   ikon         dokumen | kerja | gedung | whatsapp | cari ... (lihat IKON di js/beranda.js)
//   warna        (grup 'utama') ungu
//   baru: true -> lencana "Baru" | segera: true -> "Segera hadir" (tidak bisa diklik)
//   luar: true -> buka tab baru | sembunyi: true -> disembunyikan sementara
//   waPanitia: true -> tautan WhatsApp memakai nomor di KONTAK_PANITIA (js/config.js)
// ==============================================================
window.LAYANAN = {
  pelatihan: {
    judul: 'Layanan Pelatihan Kerja',
    sub: 'Tingkatkan keahlian Anda bersama Dinas.',
    grup: [
      { id: 'utama', gaya: 'utama', item: [
        { id: 'daftar', judul: 'Daftar Pelatihan', ket: 'Isi formulir pendaftaran peserta pelatihan kerja',
          href: 'daftar.html', ikon: 'kerja', warna: 'ungu' }
      ] },
      { id: 'lain', judul: 'Layanan lainnya', gaya: 'ubin', item: [
        { id: 'syarat', judul: 'Syarat & Alur', ket: 'Dokumen dan langkah pendaftaran', href: 'daftar.html#syarat', ikon: 'dokumen' },
        { id: 'panitia', judul: 'Hubungi Panitia', ket: 'Tanya lewat WhatsApp', href: '#', ikon: 'whatsapp', luar: true, waPanitia: true }
        // Contoh layanan baru:
        // { id: 'jadwal', judul: 'Jadwal Pelatihan', ket: 'Kelas yang akan dibuka', href: 'jadwal.html', ikon: 'cari', baru: true },
      ] }
    ]
  }
};
