// The circle: pick one topic, everyone hears it. Each person likes three topics and cannot stand one. No requests, no storage.
(function () {
  var kok = document.querySelector('[data-cember]');
  if (!kok) return;
  var soz = document.querySelector('.soz');
  var sonuc = soz.querySelector('.sonuc');
  var kisiler = [].slice.call(kok.querySelectorAll('.balonlar li'));
  var dugmeler = [].slice.call(soz.querySelectorAll('button'));
  // Same order as the balloons: guitar, book, cup, camera, ball, and the one lying back.
  var zevk = [
    { sever: ['gitar', 'kahve', 'ay'], sevmez: 'top' },
    { sever: ['kitap', 'ay', 'kahve'], sevmez: 'gitar' },
    { sever: ['kahve', 'kamera', 'kitap'], sevmez: 'ay' },
    { sever: ['kamera', 'gitar', 'ay'], sevmez: 'kitap' },
    { sever: ['top', 'gitar', 'kamera'], sevmez: 'kahve' },
    { sever: ['ay', 'top', 'kahve'], sevmez: 'kamera' }
  ];
  var duyulan = {};
  soz.hidden = false;
  sonuc.textContent = sonuc.getAttribute('data-ilk');

  function ac(d) {
    var konu = d.getAttribute('data-konu');
    var resim = d.querySelector('img').getAttribute('src');
    var isinan = 0, soguyan = 0, eski = duyulan[konu];
    dugmeler.forEach(function (b) { b.setAttribute('aria-pressed', String(b === d)); });
    kisiler.forEach(function (li, i) {
      var hal = eski ? 'bos' : zevk[i].sever.indexOf(konu) > -1 ? 'sicak' : zevk[i].sevmez === konu ? 'soguk' : 'bos';
      if (hal === 'sicak') isinan++;
      if (hal === 'soguk') soguyan++;
      setTimeout(function () { li.className = hal; li.firstElementChild.src = resim; }, i * 70);
    });
    duyulan[konu] = true;
    sonuc.textContent = eski ? sonuc.getAttribute('data-eskidi')
      : sonuc.getAttribute('data-isindi').replace('{n}', isinan) + (soguyan ? ' ' + sonuc.getAttribute('data-sogudu') : '');
  }
  dugmeler.forEach(function (d) { d.addEventListener('click', function () { ac(d); }); });
})();
