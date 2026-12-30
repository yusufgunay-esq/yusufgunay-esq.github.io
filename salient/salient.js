// One front, four heights. The stage rises from the ground to the whole map. No requests, no storage.
(function () {
  var sahne = document.querySelector('[data-sahne]');
  if (!sahne) return;
  document.documentElement.classList.add('js');
  var yigin = sahne.querySelector('.yigin');
  var kareler = [].slice.call(sahne.querySelectorAll('.kare'));
  var secim = sahne.querySelector('.bedenler-sec');
  var yuksel = sahne.querySelector('[data-yuksel]');
  var simdi = 0;
  sahne.querySelector('.kumanda').hidden = false;

  var dugmeler = kareler.map(function (kare, i) {
    kare.style.top = -100 * i + '%';
    var d = document.createElement('button');
    d.type = 'button';
    d.textContent = kare.getAttribute('data-ad');
    d.addEventListener('click', function () { git(i); });
    secim.appendChild(d);
    return d;
  });
  function git(i) {
    simdi = i;
    yigin.style.setProperty('--kat', i);
    yuksel.setAttribute('data-yon', i === kareler.length - 1 ? 'in' : 'cik');
    dugmeler.forEach(function (d, k) { d.setAttribute('aria-pressed', String(k === i)); });
    kareler.forEach(function (k, n) { k.setAttribute('aria-hidden', String(n !== i)); });
  }
  yuksel.addEventListener('click', function () { git((simdi + 1) % kareler.length); });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (g, o) {
      if (!g[0].isIntersecting) return;
      kareler.forEach(function (k) { k.querySelector('img').loading = 'eager'; });
      o.disconnect();
    }, { rootMargin: '300px' }).observe(sahne);
  }
  git(0);
})();
