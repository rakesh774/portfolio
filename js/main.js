/* ==========================================================================
   RAKESH KOPPULA — PORTFOLIO & INQUIRY SCRIPT
   ========================================================================== */

// WhatsApp number with country code (India +91)
const WHATSAPP_NUMBER = "919912884321";
const CONTACT_EMAIL = "rakeshkoppula2113p@gmail.com";

document.addEventListener("DOMContentLoaded", () => {
  initMobileNav();
  initProjectFilters();
  initFaqAccordion();
  initInquiryForm();
});

function initMobileNav() {
  const btn = document.getElementById("mobileMenuBtn");
  const drawer = document.getElementById("mobileDrawer");
  if (!btn || !drawer) return;

  btn.addEventListener("click", () => {
    const isOpen = drawer.classList.toggle("open");
    btn.setAttribute("aria-expanded", String(isOpen));
    drawer.setAttribute("aria-hidden", String(!isOpen));
  });

  drawer.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      drawer.classList.remove("open");
      btn.setAttribute("aria-expanded", "false");
      drawer.setAttribute("aria-hidden", "true");
    });
  });
}

function initProjectFilters() {
  const buttons = document.querySelectorAll(".filter-btn");
  const cards = document.querySelectorAll(".project-card");
  if (!buttons.length || !cards.length) return;

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      buttons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const filter = btn.dataset.filter;
      cards.forEach((card) => {
        const match = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("hidden", !match);
      });
    });
  });
}

function initInquiryForm() {
  const nameEl = document.getElementById("clientName");
  const companyEl = document.getElementById("clientCompany");
  const serviceEl = document.getElementById("serviceType");
  const budgetEl = document.getElementById("budgetRange");
  const timelineEl = document.getElementById("projectTimeline");
  const briefEl = document.getElementById("projectBrief");

  const emailBtn = document.getElementById("sendEmailBtn");
  const whatsappBtn = document.getElementById("sendWhatsappBtn");
  const copyBtn = document.getElementById("copyBriefBtn");
  const statusEl = document.getElementById("formStatus");

  if (!serviceEl || !emailBtn || !whatsappBtn) return;

  function buildMessage() {
    const name = nameEl?.value.trim() || "Not specified";
    const company = companyEl?.value.trim() || "Not specified";
    const service = serviceEl.value;
    const budget = budgetEl?.value || "Not specified";
    const timeline = timelineEl?.value || "Not specified";
    const notes = briefEl?.value.trim() || "Looking to discuss project scope.";

    return [
      `Hi Rakesh, I want a ${service}.`,
      "",
      `Name: ${name}`,
      `Organization: ${company}`,
      `Estimated Budget: ${budget}`,
      `Target Timeline: ${timeline}`,
      "",
      `Scope & Goals:`,
      notes,
    ].join("\n");
  }

  function updateLinks() {
    const message = buildMessage();
    const subject = encodeURIComponent(`Project Inquiry: ${serviceEl.value}`);
    const body = encodeURIComponent(message);

    emailBtn.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
    const waBase = WHATSAPP_NUMBER ? `https://wa.me/${WHATSAPP_NUMBER}` : "https://wa.me/";
    whatsappBtn.href = `${waBase}?text=${body}`;

    return message;
  }

  [nameEl, companyEl, serviceEl, budgetEl, timelineEl, briefEl].forEach((el) => {
    if (!el) return;
    el.addEventListener("input", updateLinks);
    el.addEventListener("change", updateLinks);
  });

  document.querySelectorAll("[data-prefill]").forEach((link) => {
    link.addEventListener("click", () => {
      const targetService = link.dataset.prefill;
      if (targetService) {
        serviceEl.value = targetService;
        updateLinks();
      }
    });
  });

  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      const msg = updateLinks();
      try {
        await navigator.clipboard.writeText(msg);
        if (statusEl) statusEl.textContent = "Project brief copied to clipboard.";
      } catch {
        if (statusEl) statusEl.textContent = "Use Send via Email or WhatsApp above.";
      }
      setTimeout(() => {
        if (statusEl) statusEl.textContent = "";
      }, 3000);
    });
  }

  updateLinks();
}

function initFaqAccordion() {
  const items = document.querySelectorAll(".faq-item");
  if (!items.length) return;

  items.forEach((item) => {
    const trigger = item.querySelector(".faq-trigger");
    if (!trigger) return;

    trigger.addEventListener("click", () => {
      const isOpen = item.classList.toggle("open");
      trigger.setAttribute("aria-expanded", String(isOpen));
    });
  });
}
