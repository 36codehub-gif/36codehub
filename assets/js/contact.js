const CONFIG = {
  whatsappNumber: "910000000000", // Replace with your active WhatsApp number (country code + number, no +)
  email: "36codehub@gmail.com",
  phoneDisplay: "+91 00000 00000"
};

(function () {
  const form = document.getElementById("contact-form");
  const statusEl = document.getElementById("form-status");
  const emailBtn = document.getElementById("email-draft-btn");
  const quickWa = document.getElementById("quick-whatsapp-btn");
  const nlForm = document.getElementById("newsletter-form");
  const nlStatus = document.getElementById("newsletter-status");

  if (quickWa) {
    quickWa.href = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent("Hello 36CODEHUB, I would like to discuss a project.")}`;
    quickWa.target = "_blank";
    quickWa.rel = "noopener noreferrer";
  }

  function getValidatedData() {
    if (!form) return null;
    const name = document.getElementById("c-name").value.trim();
    const email = document.getElementById("c-email").value.trim();
    const service = document.getElementById("c-service").value;
    const budget = document.getElementById("c-budget").value;
    const message = document.getElementById("c-message").value.trim();

    if (!name || !email || !service || !message) {
      statusEl.className = "status-err";
      statusEl.textContent = "Please complete all required (*) fields.";
      return null;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      statusEl.className = "status-err";
      statusEl.textContent = "Please enter a valid email address.";
      return null;
    }
    return { name, email, service, budget, message };
  }

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const data = getValidatedData();
      if (!data) return;
      const text = `Hello 36CODEHUB,%0A%0AName: ${encodeURIComponent(data.name)}%0AEmail: ${encodeURIComponent(data.email)}%0AService: ${encodeURIComponent(data.service)}%0ABudget: ${encodeURIComponent(data.budget)}%0ADetails: ${encodeURIComponent(data.message)}`;
      window.open(`https://wa.me/${CONFIG.whatsappNumber}?text=${text}`, "_blank", "noopener,noreferrer");
      statusEl.className = "status-ok";
      statusEl.textContent = "WhatsApp inquiry draft generated! (Note: No data is saved to a database on static hosting.)";
    });
  }

  if (emailBtn) {
    emailBtn.addEventListener("click", () => {
      const data = getValidatedData();
      if (!data) return;
      const subject = encodeURIComponent(`Project Inquiry: ${data.service} — ${data.name}`);
      const body = encodeURIComponent(`Name: ${data.name}\nEmail: ${data.email}\nService: ${data.service}\nBudget: ${data.budget}\n\nDetails:\n${data.message}`);
      window.location.href = `mailto:${CONFIG.email}?subject=${subject}&body=${body}`;
      statusEl.className = "status-ok";
      statusEl.textContent = "Email draft opened in your default mail client.";
    });
  }

  if (nlForm) {
    nlForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = document.getElementById("nl-email").value.trim();
      if (!email) return;
      window.location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent("Newsletter Subscription")}&body=${encodeURIComponent("Please subscribe me to updates: " + email)}`;
      nlStatus.className = "status-ok";
      nlStatus.textContent = "Draft opened to send your subscription request via email.";
    });
  }
})();
