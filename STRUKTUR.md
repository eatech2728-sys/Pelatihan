# Struktur situs Pendaftaran Pelatihan — Dinas Koperasi, UKM dan Tenaga Kerja Kab. Wakatobi

Situs statis (GitHub Pages) + PWA. Backend: Google Apps Script (alamat di `js/config.js`).

| File | Fungsi |
|---|---|
| index.html | Menu Pelatihan (beranda) |
| syarat.html | Syarat & alur pendaftaran |
| daftar.html | Formulir pendaftaran (wizard) |
| js/config.js | Alamat Apps Script + nomor WhatsApp panitia (ganti nomor contoh di sini) |
| js/layanan-data.js, js/beranda.js | Isi & tampilan kartu menu |
| js/kirim.js, js/form.js, js/upload.js, js/usia.js, js/pelatihan.js, js/wizard.js | Alur formulir |
| js/suara.js, js/ui.js, js/pembuka.js, js/sukses.js | Efek suara, antarmuka, animasi pembuka, layar sukses |
| manifest.json, sw.js, icon-*.png, screenshots/ | PWA |
| .well-known/assetlinks.json | Verifikasi aplikasi Android — jangan dihapus |

Catatan: angka `?v=` pada tautan css/js di HTML adalah penanda cache. Ubah semuanya bersamaan setiap kali file css/js diubah (sekarang 20261221).
