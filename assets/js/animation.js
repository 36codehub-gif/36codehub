(function () {
  if (typeof gsap === "undefined" || typeof ScrollTrigger === "undefined") return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  gsap.registerPlugin(ScrollTrigger);

  gsap.utils.toArray(".reveal-up").forEach((el) => {
    gsap.from(el, {
      y: 28, opacity: 0, duration: 0.7, ease: "power2.out",
      scrollTrigger: { trigger: el, start: "top 88%", once: true }
    });
  });

  gsap.utils.toArray(".reveal-left").forEach((el) => {
    gsap.from(el, {
      x: -32, opacity: 0, duration: 0.75, ease: "power2.out",
      scrollTrigger: { trigger: el, start: "top 85%", once: true }
    });
  });

  gsap.utils.toArray(".reveal-right").forEach((el) => {
    gsap.from(el, {
      x: 32, opacity: 0, duration: 0.75, ease: "power2.out",
      scrollTrigger: { trigger: el, start: "top 85%", once: true }
    });
  });
})();
