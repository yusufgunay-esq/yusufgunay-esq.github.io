// Paddle checkout for the pricing page.
// Fill in the client-side token and price IDs from the Paddle dashboard
// (Developer tools > Authentication, and Catalog > Products). A client-side
// token is public by design: it can only open checkouts, never read data.
// Until the token and a product's price ID are set, that product's Buy button
// keeps its email link, or stays hidden if it has none.
// Fill in a product's price ID only once its license can be delivered.
// Paddle.js is loaded only when the visitor clicks Buy, so the page itself
// makes no request to another company.
(function () {
  var PADDLE = {
    ortam: 'production',          // 'sandbox' while testing
    token: '',                    // live_... or test_...
    fiyat: {                      // pri_...
      'tern-kurum': '',           // Tern Organization License, per device per year
      'opcon': '',                // OPCON, one-time
      'divit': '',                // Divit, one-time
      'bochazip': ''              // BochaZip, one-time
    }
  };

  if (!PADDLE.token) return;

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

  document.querySelectorAll('[data-urun]').forEach(function (dugme) {
    if (!PADDLE.fiyat[dugme.dataset.urun]) return;
    dugme.hidden = false;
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
        var yedek = dugme.getAttribute('href');
        if (yedek !== '#') location.href = yedek;
      });
    });
  });
})();
