document.addEventListener("DOMContentLoaded", () => {
  const menuBtn = document.getElementById("menuBtn");
  const mobileMenu = document.getElementById("mobileMenu");
  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener("click", () => mobileMenu.classList.toggle("hidden"));
    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => mobileMenu.classList.add("hidden"));
    });
  }

  const revealEls = document.querySelectorAll(".reveal");
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("opacity-100", "translate-y-0");
        entry.target.classList.remove("opacity-0", "translate-y-6");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  revealEls.forEach((el) => {
    el.classList.add("transition-all", "duration-700", "ease-out", "opacity-0", "translate-y-6");
    revealObserver.observe(el);
  });

  const applyHeaderBg = () => {
    const scrolled = window.scrollY > 20;
    document.querySelectorAll(".fixed.inset-x-0.top-0, .sticky.top-0").forEach((bar) => {
      if (scrolled) bar.classList.add("shadow-soft");
      else bar.classList.remove("shadow-soft");
    });
  };
  window.addEventListener("scroll", applyHeaderBg, { passive: true });
  applyHeaderBg();

  const lightbox = document.getElementById("lightbox");
  const lightboxTitle = document.getElementById("lightboxTitle");
  const closeLightbox = document.getElementById("closeLightbox");

  const hideLightbox = () => {
    if (!lightbox) return;
    lightbox.classList.add("hidden");
    lightbox.classList.remove("flex");
    document.body.classList.remove("overflow-hidden");
  };

  document.querySelectorAll(".lightbox-trigger").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (!lightbox || !lightboxTitle) return;
      lightboxTitle.textContent = btn.dataset.lightboxTitle || "Screenshot";
      lightbox.classList.remove("hidden");
      lightbox.classList.add("flex");
      document.body.classList.add("overflow-hidden");
    });
  });

  if (closeLightbox) closeLightbox.addEventListener("click", hideLightbox);
  if (lightbox) {
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) hideLightbox();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") hideLightbox();
  });
});