// The sky seal: X Y A X Y A turns the page from day to night, and back. No requests, no storage.
(function () {
  var kok = document.querySelector('[data-gok]');
  if (!kok) return;
  var sayfa = document.documentElement;
  var kutu = kok.querySelector('.basma');
  var sira = kutu.querySelector('.notalar');
  var notalar = [].slice.call(sira.children);
  var fisilti = kutu.querySelector('.fisilti');
  var MUHUR = 'xyaxya';
  var yer = 0;
  kutu.hidden = false;
  soyle('ilk');

  function soyle(ne) { fisilti.textContent = fisilti.getAttribute('data-' + ne); }
  function ciz() { notalar.forEach(function (n, i) { n.classList.toggle('dogru', i < yer); }); }
  function bas(tus) {
    if (tus === MUHUR[yer]) {
      yer++;
      ciz();
      if (yer < MUHUR.length) return;
      soyle(sayfa.classList.toggle('gece') ? 'gece' : 'gunduz');
      yer = 0;
      setTimeout(ciz, 900);
      return;
    }
    var yarim = yer > 0;
    yer = tus === MUHUR[0] ? 1 : 0;
    ciz();
    if (!yarim) return;
    soyle('yanlis');
    sira.classList.remove('sarsil');
    void sira.offsetWidth;
    sira.classList.add('sarsil');
  }
  kutu.addEventListener('click', function (e) {
    var d = e.target.closest('[data-tus]');
    if (d) bas(d.getAttribute('data-tus'));
  });
  document.addEventListener('keydown', function (e) {
    if (e.ctrlKey || e.metaKey || e.altKey || e.repeat) return;
    var tus = e.key.toLowerCase();
    var d = kutu.querySelector('[data-tus="' + tus.replace(/[^a-z]/g, '') + '"]');
    if (!d) return;
    d.classList.add('basili');
    setTimeout(function () { d.classList.remove('basili'); }, 120);
    bas(tus);
  });
})();
