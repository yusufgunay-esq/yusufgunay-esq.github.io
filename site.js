// Günay Studio: the only script on the site. No requests, no storage.
(function () {
  var yil = document.getElementById('yil');
  if (yil) yil.textContent = new Date().getFullYear();

  // Hero stage leans toward the pointer. One rAF per frame at most, eased by CSS transitions.
  var sahne = document.querySelector('.sahne');
  if (!sahne || matchMedia('(prefers-reduced-motion: reduce)').matches || !matchMedia('(pointer: fine)').matches) return;
  var bekliyor = false, x = 0, y = 0;
  addEventListener('pointermove', function (e) {
    x = e.clientX / innerWidth * 2 - 1;
    y = e.clientY / innerHeight * 2 - 1;
    if (bekliyor) return;
    bekliyor = true;
    requestAnimationFrame(function () {
      sahne.style.setProperty('--x', x.toFixed(3));
      sahne.style.setProperty('--y', y.toFixed(3));
      bekliyor = false;
    });
  }, { passive: true });
})();
