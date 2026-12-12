// Animasi halaman Syarat & Alur: muncul saat digulir (tanpa pustaka).
(function(){
  var els=document.querySelectorAll('.sy-ringkas div,.sy-kartu,.sy-cek li,.sy-alur li,.sy-cta');
  els.forEach(function(e,i){e.classList.add('sy-rv');e.style.setProperty('--d',(i%6)*70+'ms');});
  function tampil(e){e.classList.add('sy-on');}
  if(!('IntersectionObserver' in window)){els.forEach(tampil);return;}
  var io=new IntersectionObserver(function(l){l.forEach(function(x){if(x.isIntersecting){tampil(x.target);io.unobserve(x.target);}});},{threshold:.15,rootMargin:'0px 0px -6% 0px'});
  els.forEach(function(e){io.observe(e);});
  // jaga-jaga: jika ada yang belum tampil, tampilkan
  setTimeout(function(){els.forEach(tampil);},4000);
})();
