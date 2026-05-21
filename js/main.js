/**
 * Rachel Success Portfolio — Main Application
 */

(function () {
  "use strict";

  const config = typeof SITE_CONFIG !== "undefined" ? SITE_CONFIG : {};
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

  /* ---- Service Icons (SVG) ---- */
  const SERVICE_ICONS = {
    presentation: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg>',
    slideDeck: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 12h8M8 8h5M8 16h6"/></svg>',
    flyer: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><path d="M14 2v6h6M9 13h6M9 17h4"/></svg>',
    label: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.59 13.41l-7.17 7.17a2 2 0 01-2.83 0L2 12V2h10l8.59 8.59a2 2 0 010 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/></svg>',
    slides: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/></svg>',
    powerpoint: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>',
    social: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37zM17.5 6.5h.01"/></svg>',
    brand: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>',
    marketing: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 01-3.46 0"/></svg>',
    mural: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="1"/><path d="M3 15l5-5 4 4 6-8 3 3"/><circle cx="8.5" cy="8.5" r="1.5"/></svg>',
    stainedGlass: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16v16H4z"/><path d="M4 12h16M12 4v16M8 8l8 8M16 8l-8 8"/></svg>',
    menuDesign: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 6h16M4 12h16M4 18h10"/><circle cx="18" cy="18" r="2"/></svg>',
    juiceLabel: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 2h6l1 4H8L9 2z"/><path d="M8 6h8v14a2 2 0 01-2 2h-4a2 2 0 01-2-2V6z"/><path d="M12 10v6"/></svg>',
    magazine: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16v16H4z"/><path d="M8 4v16M16 4v16"/><path d="M4 9h16M4 15h16"/></svg>',
    canvaDesign: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M8 12h8M12 8v8"/><circle cx="17" cy="7" r="1.5" fill="currentColor"/></svg>',
    bookCover: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 016.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z"/><path d="M8 7h8M8 11h6"/></svg>',
  };

  const SOCIAL_ICONS = {
    instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37zM17.5 6.5h.01"/></svg>',
    behance: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M22 7h-7v-2h7v2zm1.726 10c-.442 2.333-2.88 4.1-5.9 4.1-3.72 0-6.6-2.55-6.6-6.1 0-3.45 2.76-6.1 6.48-6.1 3.02 0 5.44 1.85 5.9 4.7H19.3c-.35-1.35-1.48-2.2-2.97-2.2-1.9 0-3.22 1.55-3.22 3.6 0 2.08 1.34 3.6 3.25 3.6 1.5 0 2.62-.88 2.97-2.2h3.45zM2 7h7.5c3.85 0 5.5 2 5.5 4.6 0 2.1-1.05 3.5-2.5 4.1 1.9.5 3.5 2.2 3.5 4.8 0 3.2-2.2 5.5-6.5 5.5H2V7zm5 7.2c2.3 0 3.5-.9 3.5-2.5S9.3 9.2 7 9.2H5v5zm0-7.5h2c2 0 3-.8 3-2.2S11 4.5 9 4.5H5v2.2z"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.062 2.062 0 012.063-2.064 2.062 2.062 0 012.063 2.064 2.062 2.062 0 01-2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>',
  };

  /* ---- Init ---- */
  document.addEventListener("DOMContentLoaded", init);

  function init() {
    applyThemeFromStorage();
    applyConfig();
    initLoader();
    initHeader();
    initNav();
    initThemeToggle();
    initReveal();
    initPortfolioFilter();
    initLightbox();
    initContactForm();
    initWhatsAppLinks();
    initHeroSlideshow();
  }

  const HERO_GALLERY_KEYS = [
    "slideDeckGallery",
    "labelGallery",
    "muralGallery",
    "stainedGlassGallery",
    "menuDesignGallery",
    "juiceLabelGallery",
    "presentationDesignGallery",
    "powerPointGallery",
    "socialMediaGallery",
    "magazineGallery",
    "canvaDesignGallery",
    "bookCoverGallery",
    "brandIdentityGallery",
    "flyerGallery",
    "marketingMaterialGallery",
    "slideDeckGallery",
  ];

  function buildAssetPath(folder, file) {
    return folder.split("/").concat(String(file).split("/")).map(encodeURIComponent).join("/");
  }

  function getHeroSlides() {
    const keys = config.hero?.galleryKeys || HERO_GALLERY_KEYS;
    const perCategory = config.hero?.slidesPerCategory ?? 8;
    const slides = [];

    keys.forEach((key) => {
      const gallery = config[key];
      if (!gallery?.folder || !gallery.images?.length) return;

      gallery.images.slice(0, perCategory).forEach((img) => {
        slides.push({
          src: buildAssetPath(gallery.folder, img.file),
          alt: img.title || gallery.title,
          category: gallery.title,
        });
      });
    });

    return slides;
  }

  function initHeroSlideshow() {
    const container = $("#hero-slideshow");
    const labelEl = $("#hero-slide-label");
    if (!container) return;

    const slides = getHeroSlides();
    if (!slides.length) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    container.innerHTML = slides
      .map(
        (slide, i) =>
          `<div class="hero-slide${i === 0 ? " active" : ""}" data-index="${i}" style="background-image:url('${escapeAttr(slide.src)}')"></div>`
      )
      .join("");

    const slideEls = $$(".hero-slide", container);
    let current = 0;
    let timerId = null;

    const updateLabel = (index) => {
      if (labelEl && slides[index]) {
        labelEl.textContent = slides[index].category;
      }
    };

    const goToSlide = (nextIndex) => {
      if (nextIndex === current || !slideEls.length) return;

      const prev = slideEls[current];
      const next = slideEls[nextIndex];

      prev.classList.remove("active");
      prev.classList.add("leaving");
      next.classList.add("entering");

      requestAnimationFrame(() => {
        next.classList.add("active");
      });

      setTimeout(() => {
        prev.classList.remove("leaving");
        next.classList.remove("entering");
        slideEls.forEach((el, i) => {
          if (i !== nextIndex) el.classList.remove("active", "leaving", "entering");
        });
      }, 1400);

      current = nextIndex;
      updateLabel(current);
    };

    updateLabel(0);

    if (!reducedMotion && slides.length > 1) {
      const interval = config.hero?.slideIntervalMs || 3800;
      timerId = setInterval(() => {
        goToSlide((current + 1) % slides.length);
      }, interval);
    }

    document.addEventListener("visibilitychange", () => {
      if (document.hidden && timerId) {
        clearInterval(timerId);
        timerId = null;
      } else if (!document.hidden && !reducedMotion && slides.length > 1 && !timerId) {
        const interval = config.hero?.slideIntervalMs || 3800;
        timerId = setInterval(() => {
          goToSlide((current + 1) % slides.length);
        }, interval);
      }
    });
  }

  /* ---- Apply Config to DOM ---- */
  function applyConfig() {
    const { brand, contact, hero, about, seo } = config;

    if (seo) {
      document.title = seo.title || document.title;
      setMeta("description", seo.description);
    }

    setText("hero-badge", brand?.tagline);
    setText("hero-headline", hero?.headline);
    setText("hero-subheadline", hero?.subheadline);
    setText("hero-years", about?.yearsExperience);
    setText("about-bio", about?.bio);
    setText("about-years", about?.yearsExperience);
    setText("footer-statement", brand?.footerStatement);
    setText("footer-brand", brand?.name);
    setText("footer-year", new Date().getFullYear());
    setText("contact-email", contact?.email);
    setText("contact-whatsapp", contact?.whatsappDisplay);

    const logoPath = brand?.logo || "assets/logo.png";
    const faviconPath = brand?.favicon || logoPath;
    $$(".brand-logo").forEach((img) => {
      img.src = logoPath;
      if (brand?.logoAlt) img.alt = brand.logoAlt;
    });
    let favicon = document.querySelector('link[rel="icon"]');
    if (favicon && faviconPath) favicon.href = faviconPath;

    const emailLink = $("#contact-email-link");
    if (emailLink && contact?.email) emailLink.href = `mailto:${contact.email}`;

    renderList("about-strengths", about?.strengths, (item) => `<li>${escapeHtml(item)}</li>`);
    renderList("about-trust", about?.trustPoints, (item) => `<li>${escapeHtml(item)}</li>`);

    renderServices();
    renderPortfolio();
    renderTestimonials();
    renderProcess();
    renderPricing();
    renderSocialLinks();
    populateServiceSelect();
  }

  function setMeta(name, content) {
    if (!content) return;
    let el = document.querySelector(`meta[name="${name}"]`);
    if (el) el.setAttribute("content", content);
  }

  function setText(id, text) {
    const el = document.getElementById(id);
    if (el && text) el.textContent = text;
  }

  function renderList(id, items, template) {
    const el = document.getElementById(id);
    if (!el || !items?.length) return;
    el.innerHTML = items.map(template).join("");
  }

  /* ---- Services ---- */
  function renderServices() {
    const grid = $("#services-grid");
    if (!grid || !config.services) return;

    grid.innerHTML = config.services
      .map((s) => {
        if (s.galleryPage && s.previewImage) {
          const preview = escapeAttr(s.previewImage);
          const page = escapeAttr(s.galleryPage);
          return `
      <article class="service-card service-card--gallery reveal">
        <a href="${page}" class="service-card-gallery-link">
          <div class="service-card-preview">
            <img src="${preview}" alt="${escapeAttr(s.title)} preview" loading="lazy" width="400" height="280" />
            <span class="service-card-preview-badge">Preview</span>
          </div>
          <div class="service-card-body">
            <div class="service-icon">${SERVICE_ICONS[s.icon] || SERVICE_ICONS.label}</div>
            <h3>${escapeHtml(s.title)}</h3>
            <p>${escapeHtml(s.description)}</p>
            <span class="service-gallery-cta">View Gallery <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg></span>
          </div>
        </a>
      </article>`;
        }
        return `
      <article class="service-card reveal">
        <div class="service-icon">${SERVICE_ICONS[s.icon] || SERVICE_ICONS.presentation}</div>
        <h3>${escapeHtml(s.title)}</h3>
        <p>${escapeHtml(s.description)}</p>
      </article>`;
      })
      .join("");
  }

  function encodeAssetPath(path) {
    if (!path || /^https?:\/\//i.test(path)) return path;
    return path.split("/").map(encodeURIComponent).join("/");
  }

  /* ---- Portfolio ---- */
  function renderPortfolio() {
    const filtersEl = $("#portfolio-filters");
    const grid = $("#portfolio-grid");
    if (!grid) return;

    const categories = config.portfolioCategories || [];
    if (filtersEl) {
      filtersEl.innerHTML = categories
        .map(
          (c, i) =>
            `<button class="filter-btn${i === 0 ? " active" : ""}" data-filter="${c.id}" role="tab" aria-selected="${i === 0}">${escapeHtml(c.label)}</button>`
        )
        .join("");
    }

    grid.innerHTML = (config.portfolio || [])
      .map(
        (p, i) => `
      <article class="portfolio-item reveal" data-category="${p.category}" data-index="${i}" tabindex="0" role="button" aria-label="View ${escapeHtml(p.title)}">
        <img src="${escapeAttr(encodeAssetPath(p.image))}" alt="${escapeAttr(p.title)}" loading="lazy" width="400" height="300" />
        <div class="portfolio-overlay">
          <h3>${escapeHtml(p.title)}</h3>
          <p>${escapeHtml(p.description)}</p>
        </div>
      </article>`
      )
      .join("");
  }

  function initPortfolioFilter() {
    const filters = $("#portfolio-filters");
    if (!filters) return;

    filters.addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-btn");
      if (!btn) return;

      $$(".filter-btn", filters).forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");

      const filter = btn.dataset.filter;
      $$(".portfolio-item").forEach((item) => {
        const match = filter === "all" || item.dataset.category === filter;
        item.classList.toggle("hidden-item", !match);
      });
    });
  }

  /* ---- Testimonials ---- */
  function renderTestimonials() {
    const grid = $("#testimonials-grid");
    if (!grid || !config.testimonials) return;

    grid.innerHTML = config.testimonials
      .map(
        (t) => `
      <article class="testimonial-card reveal">
        <div class="testimonial-stars" aria-label="${t.rating} out of 5 stars">${"★".repeat(t.rating)}${"☆".repeat(5 - t.rating)}</div>
        <p class="testimonial-text">"${escapeHtml(t.text)}"</p>
        <div class="testimonial-author">
          <strong>${escapeHtml(t.name)}</strong>
          <span>${escapeHtml(t.company)}</span>
        </div>
      </article>`
      )
      .join("");
  }

  /* ---- Process ---- */
  function renderProcess() {
    const timeline = $("#process-timeline");
    if (!timeline || !config.process) return;

    timeline.innerHTML = config.process
      .map(
        (step) => `
      <div class="process-step reveal">
        <span class="process-number">${escapeHtml(step.step)}</span>
        <h3>${escapeHtml(step.title)}</h3>
        <p>${escapeHtml(step.description)}</p>
      </div>`
      )
      .join("");
  }

  /* ---- Pricing ---- */
  function renderPricing() {
    const grid = $("#pricing-grid");
    if (!grid || !config.pricing) return;

    grid.innerHTML = config.pricing
      .map(
        (pkg) => `
      <article class="pricing-card reveal${pkg.featured ? " featured" : ""}">
        <h3 class="pricing-name">${escapeHtml(pkg.name)} Package</h3>
        <p class="pricing-price">${escapeHtml(pkg.price)}</p>
        <p class="pricing-delivery">${escapeHtml(pkg.delivery)}</p>
        <ul class="pricing-features">
          ${pkg.features.map((f) => `<li>${escapeHtml(f)}</li>`).join("")}
        </ul>
        <a href="#contact" class="btn ${pkg.featured ? "btn-primary" : "btn-outline"} btn-full">Get Started</a>
      </article>`
      )
      .join("");
  }

  /* ---- Social Links ---- */
  function renderSocialLinks() {
    const { contact } = config;
    if (!contact) return;

    const links = [];
    if (contact.instagram)
      links.push({ url: contact.instagram, label: "Instagram", icon: "instagram" });
    if (contact.behance)
      links.push({ url: contact.behance, label: "Behance", icon: "behance" });
    if (contact.linkedin)
      links.push({ url: contact.linkedin, label: "LinkedIn", icon: "linkedin" });

    const html =
      links.length > 0
        ? links
            .map(
              (l) =>
                `<a href="${escapeAttr(l.url)}" class="social-link" target="_blank" rel="noopener noreferrer" aria-label="${escapeAttr(l.label)}">${SOCIAL_ICONS[l.icon] || ""}</a>`
            )
            .join("")
        : "";

    ["contact-social", "footer-social"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.innerHTML = html;
    });
  }

  function populateServiceSelect() {
    const select = $("#service");
    if (!select || !config.services) return;
    config.services.forEach((s) => {
      const opt = document.createElement("option");
      opt.value = s.title;
      opt.textContent = s.title;
      select.appendChild(opt);
    });
  }

  /* ---- WhatsApp ---- */
  function initWhatsAppLinks() {
    const wa = config.contact?.whatsapp;
    if (!wa) return;

    const url = `https://wa.me/${wa.replace(/\D/g, "")}?text=${encodeURIComponent("Hi Rachel! I'd like to discuss a design project.")}`;

    const float = $("#whatsapp-float");
    if (float) float.href = url;

    const contactWa = $("#contact-whatsapp-link");
    if (contactWa) contactWa.href = url;
  }

  /* ---- Contact Form (mailto, no backend) ---- */
  function initContactForm() {
    const form = $("#contact-form");
    if (!form) return;

    form.addEventListener("submit", (e) => {
      e.preventDefault();

      const name = $("#name", form)?.value.trim();
      const email = $("#email", form)?.value.trim();
      const service = $("#service", form)?.value;
      const message = $("#message", form)?.value.trim();

      if (!name || !email || !service || !message) {
        alert("Please fill in all fields.");
        return;
      }

      const to = config.contact?.email || "";
      const subject = encodeURIComponent(`Design Inquiry: ${service}`);
      const body = encodeURIComponent(
        `Name: ${name}\nEmail: ${email}\nService: ${service}\n\n${message}`
      );

      window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;
    });
  }

  /* ---- Lightbox ---- */
  function initLightbox() {
    const lightbox = $("#lightbox");
    const closeBtn = $("#lightbox-close");
    const grid = $("#portfolio-grid");
    if (!lightbox || !grid) return;

    const open = (index) => {
      const item = config.portfolio?.[index];
      if (!item) return;

      $("#lightbox-image").src = encodeAssetPath(item.image);
      $("#lightbox-image").alt = item.title;
      setText("lightbox-title", item.title);
      setText("lightbox-desc", item.description);

      lightbox.removeAttribute("hidden");
      lightbox.classList.add("active");
      document.body.style.overflow = "hidden";
    };

    const close = () => {
      lightbox.classList.remove("active");
      lightbox.setAttribute("hidden", "");
      document.body.style.overflow = "";
    };

    grid.addEventListener("click", (e) => {
      const item = e.target.closest(".portfolio-item");
      if (item) open(parseInt(item.dataset.index, 10));
    });

    grid.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        const item = e.target.closest(".portfolio-item");
        if (item) {
          e.preventDefault();
          open(parseInt(item.dataset.index, 10));
        }
      }
    });

    closeBtn?.addEventListener("click", close);
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) close();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && lightbox.classList.contains("active")) close();
    });
  }

  /* ---- Page Loader ---- */
  function initLoader() {
    document.body.classList.add("loading");
    const loader = $("#page-loader");

    window.addEventListener("load", () => {
      setTimeout(() => {
        loader?.classList.add("hidden");
        document.body.classList.remove("loading");
      }, 1200);
    });
  }

  /* ---- Sticky Header ---- */
  function initHeader() {
    const header = $("#header");
    if (!header) return;

    const onScroll = () => {
      header.classList.toggle("scrolled", window.scrollY > 50);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ---- Mobile Nav ---- */
  function initNav() {
    const toggle = $("#nav-toggle");
    const menu = $("#nav-menu");

    toggle?.addEventListener("click", () => {
      const open = menu.classList.toggle("open");
      toggle.classList.toggle("active", open);
      toggle.setAttribute("aria-expanded", String(open));
    });

    $$(".nav-link", menu).forEach((link) => {
      link.addEventListener("click", () => {
        menu.classList.remove("open");
        toggle.classList.remove("active");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ---- Theme Toggle ---- */
  function initThemeToggle() {
    const btn = $("#theme-toggle");
    btn?.addEventListener("click", () => {
      const html = document.documentElement;
      const next = html.dataset.theme === "dark" ? "light" : "dark";
      html.dataset.theme = next;
      localStorage.setItem("theme", next);
      updateThemeColor(next);
    });
  }

  function applyThemeFromStorage() {
    const saved = localStorage.getItem("theme");
    const prefersLight = window.matchMedia("(prefers-color-scheme: light)").matches;
    const theme = saved || (prefersLight ? "light" : "dark");
    document.documentElement.dataset.theme = theme;
    updateThemeColor(theme);
  }

  function updateThemeColor(theme) {
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = theme === "light" ? "#ffffff" : "#0f0f0f";
  }

  /* ---- Scroll Reveal ---- */
  function initReveal() {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );

    const observe = () => {
      $$(".reveal").forEach((el) => observer.observe(el));
    };

    observe();

    const mutationObserver = new MutationObserver(observe);
    ["services-grid", "portfolio-grid", "testimonials-grid", "process-timeline", "pricing-grid"].forEach(
      (id) => {
        const el = document.getElementById(id);
        if (el) mutationObserver.observe(el, { childList: true });
      }
    );
  }

  /* ---- Utilities ---- */
  function escapeHtml(str) {
    if (!str) return "";
    const div = document.createElement("div");
    div.textContent = str;
    return div.innerHTML;
  }

  function escapeAttr(str) {
    return escapeHtml(str).replace(/"/g, "&quot;");
  }
})();
