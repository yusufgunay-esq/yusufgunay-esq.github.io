/* BochaZip product page: the space ledger, and a quiet entrance. */

const lang = document.documentElement.lang === 'en' ? 'en' : 'tr';
const sozluk = {
  tr: {
    gb: 'GB',
    sigar: 'Sığar',
    yetmez: 'Yetmez',
    bos: 'boş kalır',
    eksik: 'eksik',
    normalEtiket: (gerek, bos) => `Sıradan araç ${gerek} GB ister, ${bos} GB boş alan var.`,
    bochaEtiket: (gerek, bos) => `BochaZip en fazla ${gerek} GB ister, ${bos} GB boş alan var.`,
  },
  en: {
    gb: 'GB',
    sigar: 'Fits',
    yetmez: 'Not enough',
    bos: 'left',
    eksik: 'short',
    normalEtiket: (gerek, bos) => `An ordinary tool needs ${gerek} GB; ${bos} GB is free.`,
    bochaEtiket: (gerek, bos) => `BochaZip needs at most ${gerek} GB; ${bos} GB is free.`,
  },
};
const s = sozluk[lang];
const sayi = new Intl.NumberFormat(lang === 'tr' ? 'tr-TR' : 'en-US', {
  maximumFractionDigits: 1,
});

const hesap = document.getElementById('hesap');
if (hesap) {
  const arsivGirdi = document.getElementById('arsiv');
  const bosGirdi = document.getElementById('bos');
  const arsivDeger = document.getElementById('arsiv-deger');
  const bosDeger = document.getElementById('bos-deger');
  const normalHukum = document.getElementById('normal-hukum');
  const bochaHukum = document.getElementById('bocha-hukum');
  const normalBar = document.getElementById('normal-bar');
  const normalArsiv = document.getElementById('normal-arsiv');
  const normalDosya = document.getElementById('normal-dosya');
  const bochaBar = document.getElementById('bocha-bar');
  const bochaArsiv = document.getElementById('bocha-arsiv');
  const bochaDosya = document.getElementById('bocha-dosya');
  const normalGerek = document.getElementById('normal-gerek');
  const bochaGerek = document.getElementById('bocha-gerek');
  const oynat = document.getElementById('oynat');

  const azalt = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let kare = 0;
  let oynuyor = false;

  const yuzde = (deger) => Math.max(0, Math.min(100, deger));

  function degerYaz() {
    const a = Number(arsivGirdi.value);
    const b = Number(bosGirdi.value);
    arsivDeger.textContent = `${sayi.format(a)} ${s.gb}`;
    bosDeger.textContent = `${sayi.format(b)} ${s.gb}`;
    return { a, b };
  }

  function hukumYaz(el, iyi, kalan, kelime) {
    el.classList.toggle('hukum--iyi', iyi);
    el.classList.toggle('hukum--kotu', !iyi);
    el.textContent = `${iyi ? s.sigar : s.yetmez} · ${sayi.format(kalan)} ${s.gb} ${kelime}`;
  }

  function ciz(an = 0) {
    const { a, b } = degerYaz();
    const gerekNormal = a * 2;

    normalGerek.textContent = `${sayi.format(gerekNormal)} ${s.gb}`;
    bochaGerek.textContent = `${sayi.format(a)} ${s.gb}`;

    const sigarNormal = gerekNormal <= b;
    const sigarBocha = a <= b;
    hukumYaz(normalHukum, sigarNormal, sigarNormal ? b - gerekNormal : gerekNormal - b, sigarNormal ? s.bos : s.eksik);
    hukumYaz(bochaHukum, sigarBocha, sigarBocha ? b - a : a - b, sigarBocha ? s.bos : s.eksik);

    normalBar.classList.toggle('bar--tasma', !sigarNormal);
    bochaBar.classList.toggle('bar--tasma', !sigarBocha);
    normalBar.setAttribute('aria-label', s.normalEtiket(sayi.format(gerekNormal), sayi.format(b)));
    bochaBar.setAttribute('aria-label', s.bochaEtiket(sayi.format(a), sayi.format(b)));

    // The ordinary bar shows the full requirement against the free space.
    const normalDolgu = sigarNormal ? (gerekNormal / b) * 100 : 100;
    normalArsiv.style.width = `${yuzde(normalDolgu / 2)}%`;
    normalDosya.style.width = `${yuzde(normalDolgu / 2)}%`;

    // In place the total never grows: the archive part shrinks as files land.
    const toplam = sigarBocha ? (a / b) * 100 : 100;
    bochaArsiv.style.width = `${yuzde(toplam * (1 - an))}%`;
    bochaDosya.style.width = `${yuzde(toplam * an)}%`;
  }

  function durdur() {
    if (kare) cancelAnimationFrame(kare);
    kare = 0;
    oynuyor = false;
    oynat.disabled = false;
  }

  function oynatBasla() {
    if (oynuyor) return;
    durdur();
    if (azalt) {
      ciz(1);
      return;
    }
    oynuyor = true;
    oynat.disabled = true;
    const sure = 2300;
    const bas = performance.now();
    const adim = (simdi) => {
      const t = Math.min(1, (simdi - bas) / sure);
      const yumusak = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      ciz(yumusak);
      if (t < 1) {
        kare = requestAnimationFrame(adim);
      } else {
        kare = 0;
        oynuyor = false;
        oynat.disabled = false;
      }
    };
    kare = requestAnimationFrame(adim);
  }

  arsivGirdi.addEventListener('input', () => {
    durdur();
    ciz(0);
  });
  bosGirdi.addEventListener('input', () => {
    durdur();
    ciz(0);
  });
  oynat.addEventListener('click', () => {
    ciz(0);
    oynatBasla();
  });

  ciz(0);
}

/* A soft rise as each block enters the viewport. */
const parcalar = [...document.querySelectorAll('.ortaya')];
const azaltHareket = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (azaltHareket || !('IntersectionObserver' in window)) {
  for (const parca of parcalar) parca.classList.add('gorundu');
} else {
  const gozcu = new IntersectionObserver(
    (girisler) => {
      for (const giris of girisler) {
        if (!giris.isIntersecting) continue;
        giris.target.classList.add('gorundu');
        gozcu.unobserve(giris.target);
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
  );
  for (const parca of parcalar) gozcu.observe(parca);
}
