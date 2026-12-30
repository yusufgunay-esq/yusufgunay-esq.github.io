// Günay Studio, home page. No requests, no storage.
(function () {
  var yil = document.getElementById('yil');
  if (yil) yil.textContent = new Date().getFullYear();

  // Opening: pointing at a name, or tabbing to it, shows its picture.
  [].forEach.call(document.querySelectorAll('[data-vitrin]'), function (yari) {
    var resimler = [].slice.call(yari.querySelectorAll('.cam img'));
    var adlar = [].slice.call(yari.querySelectorAll('.adlar a'));
    var etiket = yari.querySelector('.hedef');
    function goster(i) {
      resimler.forEach(function (r, k) { r.loading = 'eager'; r.classList.toggle('acik', k === i); });
      adlar.forEach(function (a, k) { a.classList.toggle('secili', k === i); });
      if (etiket) etiket.hidden = !adlar[i].hasAttribute('data-hedef');
    }
    adlar.forEach(function (a, i) {
      a.addEventListener('pointerenter', function () { goster(i); });
      a.addEventListener('focus', function () { goster(i); });
    });
  });
})();
