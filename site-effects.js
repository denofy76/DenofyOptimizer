(() => {
  "use strict";
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  if (motion.matches || !("IntersectionObserver" in window)) return;

  // Keep the first screen immediately visible, including the LCP candidate.
  const targets = document.querySelectorAll(
    ".trust-item, .card, .note, .faq details, .social, .about-profile, .concept, .version-panel",
  );
  const below = Array.from(targets).filter((node) => node.getBoundingClientRect().top >= innerHeight);
  if (!below.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.dataset.reveal = "shown";
          observer.unobserve(entry.target);
        }
      }
    },
    { rootMargin: "0px 0px 40px" },
  );
  document.documentElement.classList.add("motion-ready");
  below.forEach((node, index) => {
    node.dataset.reveal = "pending";
    node.style.setProperty("--reveal-delay", (index % 3) * 40 + "ms");
    observer.observe(node);
  });
  motion.addEventListener(
    "change",
    () => {
      observer.disconnect();
      document.documentElement.classList.remove("motion-ready");
    },
    { once: true },
  );
})();
