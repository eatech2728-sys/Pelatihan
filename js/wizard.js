// ==============================================================
// Wizard formulir pendaftaran pelatihan: satu langkah per layar
// Langkah ditentukan oleh <div class="wiz-step" data-wiz="n"> di daftar.html.
// Tanpa JS ini semua bagian tetap tampil (formulir panjang biasa).
// ==============================================================
(function () {
  const form = document.getElementById('formPelatihan');
  if (!form) return;
  const langkah = Array.from(form.querySelectorAll('.wiz-step'));
  if (!langkah.length) return;
  const akhir = langkah.length - 1;
  const stepBtn = Array.from(document.querySelectorAll('#plSteps .pl-step'));
  let indeks = 0, tertinggi = 0;
  const navs = [];

  terapkanKontakPanitia();
  const thn = document.getElementById('footerYear'); if (thn) thn.textContent = new Date().getFullYear();
  if (location.hash === '#syarat') setTimeout(function () { if (typeof bukaModalSyaratAlur === 'function') bukaModalSyaratAlur(); }, 600);

  langkah.forEach((el, i) => {
    const nav = document.createElement('div');
    nav.className = 'wiz-nav';
    nav.dataset.wiz = i;
    nav.innerHTML =
      '<button type="button" class="wiz-btn kembali"' + (i === 0 ? ' style="visibility:hidden" tabindex="-1" aria-hidden="true"' : '') + '>&lsaquo; Kembali</button>' +
      '<span class="wiz-info">Langkah ' + (i + 1) + ' dari ' + langkah.length + '</span>' +
      (i < akhir ? '<button type="button" class="wiz-btn lanjut">Lanjut &rsaquo;</button>' : '<span style="min-width:96px"></span>');
    nav.style.setProperty('--wiz-pct', ((i + 1) / langkah.length * 100) + '%');
    nav.querySelector('.kembali').addEventListener('click', () => ke(i - 1));
    const lanjut = nav.querySelector('.lanjut');
    if (lanjut) lanjut.addEventListener('click', maju);
    el.after(nav);
    navs.push(nav);
  });

  function ke(i, opsi) {
    opsi = opsi || {};
    if (i < 0 || i > akhir) return;
    indeks = i; tertinggi = Math.max(tertinggi, i);
    form.querySelectorAll('[data-wiz]').forEach(el => {
      const tampil = Number(el.dataset.wiz) === i;
      el.classList.toggle('wiz-hidden', !tampil);
      if (tampil && el.classList.contains('wiz-step')) { el.classList.remove('wiz-masuk'); void el.offsetWidth; el.classList.add('wiz-masuk'); }
    });
    stepBtn.forEach((b, n) => {
      b.classList.toggle('aktif', n === i);
      b.classList.toggle('selesai', n < i || (n <= tertinggi && n !== i));
      b.setAttribute('aria-current', n === i ? 'step' : 'false');
    });
    if (opsi.gulir !== false) {
      const atas = document.getElementById('plSteps');
      if (atas) atas.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function maju() {
    if (!validasiSemuaField(langkah[indeks])) return;
    if (indeks === 1 && typeof validasiUsiaSebelumKirim === 'function' && !validasiUsiaSebelumKirim()) return;
    ke(indeks + 1);
  }

  stepBtn.forEach((b, n) => b.addEventListener('click', () => {
    if (n <= tertinggi) ke(n);
    else toast('info', 'Selesaikan langkah sebelumnya dulu', 'Tekan "Lanjut" setelah kolom di langkah ini terisi.', 3500);
  }));

  // dipakai validasi: buka langkah yang memuat kolom bermasalah
  window.wizBukaSeksiDari_ = function (el) {
    const bag = el && el.closest('[data-wiz]');
    if (!bag) return;
    const n = Number(bag.dataset.wiz);
    if (n !== indeks) ke(n, { gulir: false });
  };
  window.wizReset = function () { tertinggi = 0; ke(0); };

  document.body.classList.add('wiz-bar');
  form.classList.add('wiz');
  ke(0, { gulir: false });
})();
