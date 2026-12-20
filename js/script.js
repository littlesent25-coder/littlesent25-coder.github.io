/* =========================================================
   Portfolio — script.js (vanilla JavaScript, no libraries)
   ========================================================= */

/* =========================================================
   ✏️  CONFIGURATION — EDIT YOUR DETAILS HERE
   ---------------------------------------------------------
   Everything personal lives in this one object.
   - whatsappNumber: international format, digits only,
     no "+", spaces or leading zeros (e.g. 2348012345678).
   - Leave a project link as "" and its button will show
     "Link coming soon" instead of a broken link.
   ========================================================= */
const CONFIG = {
  name: "Miracle",
  email: "ejikeugwudike@gmail.com",
  whatsappNumber: "2349047867135",
  whatsappMessage: "Hi! I came across your portfolio and would love to connect.",

  github: "https://github.com/littlesent25-coder",
  linkedin: "https://www.linkedin.com/in/thomas-miracle-ugwudike-9a1925290",

  university: "University of Nigeria Nsukka",
  graduationYear: "Graduation Year",

  projects: {
    subsidy: "https://play.google.com/store/apps/details?id=com.subsidy.app",          // Google Play Store URL
    salesmultiplier: "https://conversionbooster.miracoretechnologies.org/",  // Shopify App Store URL
    brightfitness: "https://brightfitness-a875e.web.app",    // Live website URL
  },
};
/* ======================= END CONFIG ======================= */

(() => {
  "use strict";

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* ---------- Helpers ---------- */
  const getInitials = (name) =>
    name
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0].toUpperCase())
      .join("") || "•";

  const buildWhatsAppUrl = (text) =>
    `https://wa.me/${CONFIG.whatsappNumber.replace(/\D/g, "")}?text=${encodeURIComponent(text)}`;

  const buildMailtoUrl = (subject, body) =>
    `mailto:${CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  /* ---------- 1. Apply configuration to the page ---------- */
  function applyConfig() {
    const values = {
      name: CONFIG.name,
      initials: getInitials(CONFIG.name),
      email: CONFIG.email,
      university: CONFIG.university,
      graduationYear: CONFIG.graduationYear,
    };

    $$("[data-config]").forEach((el) => {
      const key = el.dataset.config;
      if (values[key] !== undefined) el.textContent = values[key];
    });

    $$("[data-config-alt]").forEach((el) => {
      el.alt = el.dataset.configAlt.replace("{name}", CONFIG.name);
    });

    document.title = `${CONFIG.name} — Software Developer`;

    const links = {
      github: CONFIG.github,
      linkedin: CONFIG.linkedin,
      email: `mailto:${CONFIG.email}`,
      whatsapp: buildWhatsAppUrl(CONFIG.whatsappMessage),
      ...CONFIG.projects,
    };

    $$("[data-link]").forEach((el) => {
      const url = links[el.dataset.link];
      if (url) {
        el.href = url;
        return;
      }
      // No URL configured: show a clear, non-broken "coming soon" state.
      el.removeAttribute("href");
      el.removeAttribute("target");
      el.setAttribute("aria-disabled", "true");
      el.classList.add("is-disabled");
      if (el.classList.contains("btn")) el.textContent = "Link coming soon";
    });
  }

  /* ---------- 2. Mobile navigation ---------- */
  function initMobileNav() {
    const toggle = $(".nav__toggle");
    const menu = $("#nav-menu");
    if (!toggle || !menu) return;

    const setOpen = (open) => {
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      menu.classList.toggle("is-open", open);
      document.body.classList.toggle("menu-open", open);
    };

    toggle.addEventListener("click", () => {
      setOpen(toggle.getAttribute("aria-expanded") !== "true");
    });

    // Close when a link is chosen
    $$("a", menu).forEach((link) => link.addEventListener("click", () => setOpen(false)));

    // Close on Escape
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && menu.classList.contains("is-open")) {
        setOpen(false);
        toggle.focus();
      }
    });

    // Reset when resizing up to desktop
    window.matchMedia("(min-width: 901px)").addEventListener("change", (e) => {
      if (e.matches) setOpen(false);
    });
  }

  /* ---------- 3. Smooth scrolling ---------- */
  function initSmoothScroll() {
    document.addEventListener("click", (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const id = link.getAttribute("href");
      if (id === "#" || id.length < 2) return;
      const target = document.getElementById(id.slice(1));
      if (!target) return;

      e.preventDefault();
      target.scrollIntoView({ behavior: prefersReducedMotion.matches ? "auto" : "smooth", block: "start" });

      // Keep the URL tidy and move focus for keyboard / screen-reader users
      history.replaceState(null, "", id === "#home" ? location.pathname + location.search : id);
      if (id === "#main" || target.tagName === "SECTION") {
        target.setAttribute("tabindex", "-1");
        target.focus({ preventScroll: true });
      }
    });
  }

  /* ---------- 4. Header state, active nav, back-to-top ---------- */
  function initScrollUI() {
    const header = $(".site-header");
    const backToTop = $(".back-to-top");
    const navLinks = $$(".nav__link");
    const sections = navLinks
      .map((link) => document.getElementById(link.getAttribute("href").slice(1)))
      .filter(Boolean);

    let ticking = false;

    const update = () => {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;

      header.classList.toggle("is-scrolled", y > 20);
      backToTop.classList.toggle("is-visible", y > 600);
      backToTop.style.setProperty("--progress", max > 0 ? Math.min(y / max, 1).toFixed(3) : 0);

      // Active link: the last section whose top has passed ~40% of the viewport
      const marker = y + window.innerHeight * 0.4;
      let current = sections[0];
      sections.forEach((section) => {
        if (section.offsetTop <= marker) current = section;
      });
      // At the very bottom, highlight the last section
      if (y >= max - 4) current = sections[sections.length - 1];

      navLinks.forEach((link) => {
        const active = current && link.getAttribute("href") === `#${current.id}`;
        link.classList.toggle("is-active", active);
        if (active) link.setAttribute("aria-current", "true");
        else link.removeAttribute("aria-current");
      });

      ticking = false;
    };

    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          window.requestAnimationFrame(update);
          ticking = true;
        }
      },
      { passive: true }
    );
    window.addEventListener("resize", update);
    update();
  }

  /* ---------- 5. Scroll reveal animations ---------- */
  function initReveal() {
    const items = $$(".reveal");
    if (prefersReducedMotion.matches || !("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    items.forEach((el) => observer.observe(el));
  }

  /* ---------- 6. Project card interactions ---------- */
  function initProjectCards() {
    const cards = $$(".project-card");
    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    cards.forEach((card) => {
      // Expand / collapse key features
      const toggle = $(".project-card__toggle", card);
      const panel = toggle && document.getElementById(toggle.getAttribute("aria-controls"));
      if (toggle && panel) {
        toggle.addEventListener("click", () => {
          const open = toggle.getAttribute("aria-expanded") === "true";
          toggle.setAttribute("aria-expanded", String(!open));
          panel.hidden = open;
        });
      }

      // Spotlight + subtle 3D tilt that follows the pointer (desktop only)
      if (!canHover || prefersReducedMotion.matches) return;

      card.addEventListener("pointermove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty("--mx", `${x}px`);
        card.style.setProperty("--my", `${y}px`);
        const rx = ((y / rect.height) - 0.5) * -6;
        const ry = ((x / rect.width) - 0.5) * 6;
        card.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-6px)`;
      });

      card.addEventListener("pointerleave", () => {
        card.style.transform = "";
      });
    });
  }

  /* ---------- 7. Contact form: validation, mailto & WhatsApp ---------- */
  function initContactForm() {
    const form = $("#contact-form");
    if (!form) return;

    const status = $("#form-status");
    const whatsappBtn = $("#whatsapp-submit");
    const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    const rules = {
      name: (v) => (v.length < 2 ? "Please enter your name (at least 2 characters)." : ""),
      email: (v) =>
        !v ? "Please enter your email address." : !EMAIL_RE.test(v) ? "Please enter a valid email address, e.g. name@example.com." : "",
      subject: (v) => (v.length < 3 ? "Please add a short subject (at least 3 characters)." : ""),
      message: (v) => (v.length < 10 ? "Please write a message of at least 10 characters." : ""),
    };

    const showFieldError = (input, message) => {
      const field = input.closest(".field");
      const errorEl = document.getElementById(`${input.id}-error`);
      field.classList.toggle("has-error", Boolean(message));
      input.setAttribute("aria-invalid", message ? "true" : "false");
      if (errorEl) errorEl.textContent = message;
    };

    const validateField = (input) => {
      const message = rules[input.name](input.value.trim());
      showFieldError(input, message);
      return !message;
    };

    const validateForm = () => {
      const inputs = Object.keys(rules).map((name) => form.elements[name]);
      const results = inputs.map(validateField);
      const firstInvalid = inputs.find((_, i) => !results[i]);
      if (firstInvalid) firstInvalid.focus();
      return !firstInvalid;
    };

    const getData = () => ({
      name: form.elements.name.value.trim(),
      email: form.elements.email.value.trim(),
      subject: form.elements.subject.value.trim(),
      message: form.elements.message.value.trim(),
    });

    const setStatus = (type, html) => {
      status.className = `form-status is-${type}`;
      status.innerHTML = html;
      status.hidden = false;
    };

    const escapeHTML = (s) =>
      s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

    // Live validation once a field has been touched
    Object.keys(rules).forEach((name) => {
      const input = form.elements[name];
      input.addEventListener("blur", () => {
        if (input.value.trim()) validateField(input);
      });
      input.addEventListener("input", () => {
        if (input.getAttribute("aria-invalid") === "true") validateField(input);
      });
    });

    // Send via email (mailto)
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!validateForm()) {
        setStatus("error", "Please fix the highlighted fields and try again.");
        return;
      }

      const { name, email, subject, message } = getData();
      const body = `${message}\n\n—\nFrom: ${name}\nEmail: ${email}`;
      const url = buildMailtoUrl(subject, body);

      // Open the visitor's email app via a temporary mailto link
      const link = document.createElement("a");
      link.href = url;
      link.hidden = true;
      document.body.appendChild(link);
      link.click();
      link.remove();

      const safeEmail = escapeHTML(CONFIG.email);
      setStatus(
        "success",
        `<div>Thanks, ${escapeHTML(name)}! Your email app should now be open with your message ready to send. Just press <strong>Send</strong>.<br />
        Nothing opened? Email me directly at <a href="mailto:${safeEmail}">${safeEmail}</a>.
        <br /><button type="button" data-copy-email><svg aria-hidden="true"><use href="#i-copy"/></svg> Copy email address</button></div>`
      );
      form.reset();
      Object.keys(rules).forEach((n) => showFieldError(form.elements[n], ""));
    });

    // Send via WhatsApp
    whatsappBtn.addEventListener("click", () => {
      if (!validateForm()) {
        setStatus("error", "Please fix the highlighted fields before sending via WhatsApp.");
        return;
      }
      const { name, email, subject, message } = getData();
      const text = `Hi, I'm ${name} (${email}).\n\n*${subject}*\n\n${message}`;
      const win = window.open(buildWhatsAppUrl(text), "_blank", "noopener");
      if (!win) window.location.href = buildWhatsAppUrl(text);

      setStatus(
        "success",
        `Thanks, ${escapeHTML(name)}! WhatsApp has opened in a new tab with your message pre-filled. Just press <strong>Send</strong>.`
      );
      form.reset();
      Object.keys(rules).forEach((n) => showFieldError(form.elements[n], ""));
    });

    // Copy email fallback
    status.addEventListener("click", async (e) => {
      const btn = e.target.closest("[data-copy-email]");
      if (!btn) return;
      try {
        await navigator.clipboard.writeText(CONFIG.email);
        btn.textContent = "Copied!";
      } catch {
        btn.textContent = CONFIG.email;
      }
    });
  }

  /* ---------- 8. Dynamic year ---------- */
  function setYear() {
    const el = $("#year");
    if (el) el.textContent = new Date().getFullYear();
  }

  /* ---------- Init ---------- */
  applyConfig();
  initMobileNav();
  initSmoothScroll();
  initScrollUI();
  initReveal();
  initProjectCards();
  initContactForm();
  setYear();
})();
