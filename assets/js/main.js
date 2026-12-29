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
// Swipeable Team / Founder Slider
(function () {
  const slider = document.getElementById("team-slider");
  const prevBtn = document.getElementById("team-prev");
  const nextBtn = document.getElementById("team-next");
  const dotsWrap = document.getElementById("team-dots");
  if (!slider || !dotsWrap) return;

  const slides = Array.from(slider.querySelectorAll(".team-slide"));
  if (!slides.length) return;

  let current = 0;

  // Create Dots
  slides.forEach((_, idx) => {
    const dot = document.createElement("button");
    dot.className = "team-dot" + (idx === 0 ? " active" : "");
    dot.setAttribute("aria-label", `Go to team member ${idx + 1}`);
    dot.addEventListener("click", () => goToSlide(idx));
    dotsWrap.appendChild(dot);
  });

  const dots = Array.from(dotsWrap.querySelectorAll(".team-dot"));

  function updateDots(index) {
    current = index;
    dots.forEach((d, i) => d.classList.toggle("active", i === index));
  }

  function goToSlide(index) {
    const wrapped = (index + slides.length) % slides.length;
    const target = slides[wrapped];
    slider.scrollTo({ left: target.offsetLeft - slider.offsetLeft, behavior: "smooth" });
    updateDots(wrapped);
  }

  if (prevBtn) prevBtn.addEventListener("click", () => goToSlide(current - 1));
  if (nextBtn) nextBtn.addEventListener("click", () => goToSlide(current + 1));

  // Sync dots while swiping
  let scrollTimer;
  slider.addEventListener("scroll", () => {
    clearTimeout(scrollTimer);
    scrollTimer = setTimeout(() => {
      const slideWidth = slides[0].offsetWidth;
      if (slideWidth > 0) {
        const idx = Math.round(slider.scrollLeft / slideWidth);
        updateDots(Math.min(Math.max(idx, 0), slides.length - 1));
      }
    }, 60);
  }, { passive: true });
})();

// Interactive Review Star Picker & WhatsApp Submission
(function () {
  const picker = document.getElementById("star-picker");
  const ratingInput = document.getElementById("r-rating");
  const form = document.getElementById("review-form");
  const statusEl = document.getElementById("review-status");
  if (!picker || !form) return;

  const stars = Array.from(picker.querySelectorAll("button"));
  function setStars(val) {
    ratingInput.value = String(val);
    stars.forEach((btn) => {
      btn.classList.toggle("active", Number(btn.dataset.star) <= val);
    });
  }
  setStars(5);

  stars.forEach((btn) => {
    btn.addEventListener("click", () => setStars(Number(btn.dataset.star)));
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("r-name").value.trim();
    const business = document.getElementById("r-business").value.trim() || "Not provided";
    const rating = ratingInput.value;
    const text = document.getElementById("r-text").value.trim();

    if (!name || !text) {
      statusEl.className = "status-err";
      statusEl.textContent = "Please enter your name and feedback.";
      return;
    }

    const num = (typeof CONFIG !== "undefined" && CONFIG.whatsappNumber) ? CONFIG.whatsappNumber : "910000000000";
    const msg = `New Client Review for 36CODEHUB:\n\nName: ${name}\nBusiness/City: ${business}\nRating: ${rating}/5 Stars\nFeedback: ${text}`;
    window.open(`https://wa.me/${num}?text=${encodeURIComponent(msg)}`, "_blank", "noopener,noreferrer");

    statusEl.className = "status-ok";
    statusEl.textContent = "Thank you! WhatsApp draft opened to submit your review for verification.";
    form.reset();
    setStars(5);
  });
})();


