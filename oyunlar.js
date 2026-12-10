/* Oyun sayfaları hareketi: sakin varsayılan, tek kazanılmış an. */
(function () {
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var has = !!(window.gsap && window.ScrollTrigger);
  if (reduce || !has) {
    document.documentElement.classList.add("no-motion");
    return;
  }
  gsap.registerPlugin(ScrollTrigger);

  document.querySelectorAll("[data-reveal]").forEach(function (el) {
    gsap.fromTo(el,
      { opacity: 0, y: 22 },
      { opacity: 1, y: 0, duration: 0.85, ease: "power2.out",
        scrollTrigger: { trigger: el, start: "top 88%", once: true } });
  });

  var rows = document.querySelectorAll(".skorkart tbody tr");
  if (rows.length) {
    gsap.fromTo(rows,
      { opacity: 0, x: -12 },
      { opacity: 1, x: 0, duration: 0.5, stagger: 0.055, ease: "power2.out",
        scrollTrigger: { trigger: ".skorkart", start: "top 82%", once: true } });
  }

  var top = document.querySelector(".top");
  if (top) {
    gsap.fromTo(top,
      { y: -150, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.15, ease: "bounce.out", delay: 0.4 });
  }

  var sahne = document.querySelector(".sahne");
  if (sahne) {
    gsap.to(sahne, {
      y: -16, ease: "none",
      scrollTrigger: { trigger: ".oyun-acilis", start: "top top", end: "bottom top", scrub: 0.6 }
    });
  }
})();
