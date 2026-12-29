
/* =========================================
   36CODEHUB - CONTACT CONFIGURATION
========================================= */

const CONFIG = {
  whatsappNumber: "919111717276",
  email: "36codehub@gmail.com",
  phoneDisplay: "+91 9111717276"
};

(function () {
  "use strict";

  const form = document.getElementById("contact-form");
  const statusEl = document.getElementById("form-status");
  const emailBtn = document.getElementById("email-draft-btn");
  const quickWa = document.getElementById("quick-whatsapp-btn");
  const quickCall = document.getElementById("quick-call-btn");

  const nlForm = document.getElementById("newsletter-form");
  const nlStatus = document.getElementById("newsletter-status");


  /* =========================================
     QUICK WHATSAPP BUTTON
  ========================================= */

  if (quickWa) {
    const message =
      "Hello 36CODEHUB, I would like to discuss a project.";

    quickWa.href =
      `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;

    quickWa.target = "_blank";
    quickWa.rel = "noopener noreferrer";
  }


  /* =========================================
     QUICK CALL BUTTON
  ========================================= */

  if (quickCall) {
    quickCall.href = `tel:+${CONFIG.whatsappNumber}`;
    quickCall.innerHTML =
      `<i class="fa-solid fa-phone"></i> Call: ${CONFIG.phoneDisplay}`;
  }


  /* =========================================
     STATUS MESSAGE
  ========================================= */

  function showStatus(message, type = "status-ok") {
    if (!statusEl) return;

    statusEl.className = type;
    statusEl.textContent = message;
  }


  /* =========================================
     FORM VALIDATION
  ========================================= */

  function getValidatedData() {

    if (!form) return null;

    const name = document.getElementById("c-name")?.value.trim();
    const email = document.getElementById("c-email")?.value.trim();
    const service = document.getElementById("c-service")?.value;
    const budget = document.getElementById("c-budget")?.value;
    const message = document.getElementById("c-message")?.value.trim();

    if (!name || !email || !service || !message) {
      showStatus(
        "Please complete all required (*) fields.",
        "status-err"
      );
      return null;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showStatus(
        "Please enter a valid email address.",
        "status-err"
      );
      return null;
    }

    if (message.length < 10) {
      showStatus(
        "Please enter at least 10 characters in project details.",
        "status-err"
      );
      return null;
    }

    return {
      name,
      email,
      service,
      budget,
      message
    };
  }


  /* =========================================
     WHATSAPP MESSAGE GENERATOR
  ========================================= */

  function generateWhatsAppMessage(data) {

    return `
Hello 36CODEHUB,

I would like to inquire about your services.

Name: ${data.name}

Email: ${data.email}

Service Required: ${data.service}

Estimated Budget: ${data.budget}

Project Details:
${data.message}

Thank you.
    `.trim();

  }


  /* =========================================
     CONTACT FORM - WHATSAPP SUBMISSION
  ========================================= */

  if (form) {

    form.addEventListener("submit", function (e) {

      e.preventDefault();

      const data = getValidatedData();

      if (!data) return;

      const message = encodeURIComponent(
        generateWhatsAppMessage(data)
      );

      const whatsappURL =
        `https://wa.me/${CONFIG.whatsappNumber}?text=${message}`;

      const newWindow = window.open(
        whatsappURL,
        "_blank",
        "noopener,noreferrer"
      );

      if (newWindow) {
        showStatus(
          "WhatsApp opened. Please review and send your inquiry."
        );
      } else {
        showStatus(
          "WhatsApp could not open automatically. Please use the WhatsApp Inquiry button.",
          "status-err"
        );
      }

    });

  }


  /* =========================================
     EMAIL DRAFT GENERATOR
  ========================================= */

  if (emailBtn) {

    emailBtn.addEventListener("click", function () {

      const data = getValidatedData();

      if (!data) return;

      const subject = encodeURIComponent(
        `Project Inquiry: ${data.service} - ${data.name}`
      );

      const body = encodeURIComponent(
        generateWhatsAppMessage(data)
      );

      const mailtoURL =
        `mailto:${CONFIG.email}?subject=${subject}&body=${body}`;

      window.location.href = mailtoURL;

      showStatus(
        "Email draft is ready in your default email application."
      );

    });

  }


  /* =========================================
     NEWSLETTER SUBSCRIPTION
  ========================================= */

  if (nlForm) {

    nlForm.addEventListener("submit", function (e) {

      e.preventDefault();

      const emailInput = document.getElementById("nl-email");
      const email = emailInput?.value.trim();

      if (!email) {
        if (nlStatus) {
          nlStatus.className = "status-err";
          nlStatus.textContent = "Please enter your email address.";
        }
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        if (nlStatus) {
          nlStatus.className = "status-err";
          nlStatus.textContent = "Please enter a valid email address.";
        }
        return;
      }

      const subject = encodeURIComponent(
        "Newsletter Subscription - 36CODEHUB"
      );

      const body = encodeURIComponent(
        "Please subscribe me to 36CODEHUB updates.\nEmail: " + email
      );

      window.location.href =
        `mailto:${CONFIG.email}?subject=${subject}&body=${body}`;

      if (nlStatus) {
        nlStatus.className = "status-ok";
        nlStatus.textContent =
          "Newsletter subscription email draft opened. Please send it.";
      }

    });

  }

})();
