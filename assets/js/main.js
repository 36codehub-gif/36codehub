(function () {
  // Preloader
  window.addEventListener("load", () => {
    const preloader = document.getElementById("preloader");
    if (preloader) setTimeout(() => preloader.classList.add("hidden"), 300);
  });

  // Footer Year
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Navbar & Scroll Progress
  const navbar = document.getElementById("navbar");
  const progress = document.getElementById("scroll-progress");
  window.addEventListener("scroll", () => {
    if (navbar) navbar.classList.toggle("scrolled", window.scrollY > 40);
    if (progress) {
      const h = document.documentElement;
      const pct = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100;
      progress.style.width = `${pct}%`;
    }
  }, { passive: true });

  // Mobile Menu
  const hamburger = document.getElementById("hamburger");
  const navLinks = document.getElementById("nav-links");
  if (hamburger && navLinks) {
    hamburger.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      hamburger.setAttribute("aria-expanded", String(isOpen));
    });
    navLinks.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => navLinks.classList.remove("open"));
    });
  }

  // Portfolio Category Filter
  const filterBtns = document.querySelectorAll(".filter-btn");
  const portfolioCards = document.querySelectorAll(".portfolio-card");
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const filter = btn.dataset.filter;
      portfolioCards.forEach((card) => {
        card.style.display = filter === "all" || card.dataset.category === filter ? "flex" : "none";
      });
    });
  });

  // Animated Counters
  const counters = document.querySelectorAll(".stat-number");
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = Number(el.dataset.target || 0);
      const suffix = el.dataset.suffix || "";
      let current = 0;
      const step = Math.max(1, Math.ceil(target / 40));
      const timer = setInterval(() => {
        current += step;
        if (current >= target) {
          el.textContent = target + suffix;
          clearInterval(timer);
        } else {
          el.textContent = current + suffix;
        }
      }, 30);
      obs.unobserve(el);
    });
  }, { threshold: 0.4 });
  counters.forEach((c) => observer.observe(c));

  // Custom Desktop Cursor
  if (window.matchMedia("(pointer: fine)").matches) {
    const cursor = document.getElementById("custom-cursor");
    const follower = document.getElementById("custom-cursor-follower");
    if (cursor && follower) {
      window.addEventListener("mousemove", (e) => {
        cursor.style.opacity = "1";
        follower.style.opacity = "1";
        cursor.style.left = e.clientX + "px";
        cursor.style.top = e.clientY + "px";
        follower.style.left = e.clientX + "px";
        follower.style.top = e.clientY + "px";
      }, { passive: true });
    }
  }
})();
