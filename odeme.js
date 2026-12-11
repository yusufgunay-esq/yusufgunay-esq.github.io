// Paddle checkout for the pricing page.
// Fill in the client-side token and price IDs from the Paddle dashboard
// (Developer tools > Authentication, and Catalog > Products). A client-side
// token is public by design: it can only open checkouts, never read data.
// Until the token is set, the Buy button keeps its email link.
// Paddle.js is loaded only when the visitor clicks Buy, so the page itself
// makes no request to another company.
(function () {
  var PADDLE = {
    ortam: 'production',          // 'sandbox' while testing
    token: '',                    // live_... or test_...
    fiyat: { 'tern-kurum': '' }   // pri_... : Tern Organization License, per device per year
  };

  var dugme = document.getElementById('satin-al');
  if (!dugme || !PADDLE.token || !PADDLE.fiyat[dugme.dataset.urun]) return;

  var hazir = null;
  function yukle() {
    if (hazir) return hazir;
    hazir = new Promise(function (coz, red) {
      var s = document.createElement('script');
      s.src = 'https://cdn.paddle.com/paddle/v2/paddle.js';
      s.onload = function () {
        if (PADDLE.ortam === 'sandbox') window.Paddle.Environment.set('sandbox');
        window.Paddle.Initialize({ token: PADDLE.token });
        coz(window.Paddle);
      };
      s.onerror = function () { hazir = null; red(); };
      document.head.appendChild(s);
    });
    return hazir;
  }

  dugme.addEventListener('click', function (e) {
    e.preventDefault();
    var eski = dugme.textContent;
    dugme.textContent = 'Opening checkout';
    yukle().then(function (Paddle) {
      dugme.textContent = eski;
      Paddle.Checkout.open({
        items: [{ priceId: PADDLE.fiyat[dugme.dataset.urun], quantity: 1 }],
        settings: { displayMode: 'overlay', theme: 'light', allowLogout: true }
      });
    }, function () {
      dugme.textContent = eski;
      location.href = dugme.getAttribute('href');
    });
  });
})();
