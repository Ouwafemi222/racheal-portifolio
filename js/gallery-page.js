/**
 * Service Gallery Pages (Product Labels, Mural Design, etc.)
 * Set data-gallery on <body> to the config key, e.g. labelGallery or muralGallery
 */
(function () {
  "use strict";

  const config = typeof SITE_CONFIG !== "undefined" ? SITE_CONFIG : {};
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

  const galleryKey = document.body.dataset.gallery || "labelGallery";

  document.addEventListener("DOMContentLoaded", init);

  function getGallery() {
    return config[galleryKey] || null;
  }

  function buildAssetPath(folder, file) {
    const parts = folder.split("/").concat(file.split("/"));
    return parts.map((p) => encodeURIComponent(p)).join("/");
  }

  function init() {
    applyThemeFromStorage();
    initThemeToggle();
    initNav();
    initHeader();
    initWhatsApp();
    renderGallery();
    initLightbox();
    initReveal();
    setText("footer-year", new Date().getFullYear());
  }

  function renderGallery() {
    const gallery = getGallery();
    const grid = $("#service-gallery-grid");
    if (!grid || !gallery?.images?.length) return;

    const folder = gallery.folder;
    const itemLabel = gallery.itemLabel || "Design";

    setText("gallery-label", gallery.title);
    setText("gallery-title", gallery.title);
    setText("gallery-subtitle", gallery.subtitle);
    setText("gallery-count", String(gallery.images.length));
    setText("gallery-count-label", gallery.countLabel || `${itemLabel}s`);
    setText("gallery-stat-secondary", gallery.statSecondary || "High Resolution");
    setText("gallery-stat-secondary-label", gallery.statSecondaryLabel || "Delivery Format");
    setText("gallery-cta-title", gallery.ctaTitle || `Need a Custom ${gallery.title}?`);
    setText("gallery-cta-desc", gallery.ctaDesc || gallery.subtitle);
    setText("gallery-hire-btn", gallery.hireBtn || `Hire Me`);

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && gallery.subtitle) metaDesc.content = gallery.subtitle;

    document.title = `${gallery.title} Gallery | ${config.brand?.name || "Rachel Success"}`;

    grid.innerHTML = gallery.images
      .map((item, i) => {
        const src = buildAssetPath(folder, item.file);
        const title = escapeHtml(item.title || `${itemLabel} ${i + 1}`);
        return `
        <article class="gallery-item reveal" data-index="${i}" tabindex="0" role="button" aria-label="View ${title}">
          <img src="${escapeAttr(src)}" alt="${escapeAttr(item.title || gallery.title)}" loading="lazy" width="400" height="400" />
          <div class="gallery-item-overlay">
            <span>${title}</span>
          </div>
        </article>`;
      })
      .join("");
  }

  function initLightbox() {
    const gallery = getGallery();
    const lightbox = $("#lightbox");
    const closeBtn = $("#lightbox-close");
    const grid = $("#service-gallery-grid");
    const images = gallery?.images || [];
    const folder = gallery?.folder;

    if (!lightbox || !grid || !folder) return;

    const open = (index) => {
      const item = images[index];
      if (!item) return;

      $("#lightbox-image").src = buildAssetPath(folder, item.file);
      $("#lightbox-image").alt = item.title || gallery.title;
      setText("lightbox-title", item.title || gallery.title);
      setText("lightbox-desc", gallery.subtitle || "");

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
      const item = e.target.closest(".gallery-item");
      if (item) open(parseInt(item.dataset.index, 10));
    });

    grid.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        const item = e.target.closest(".gallery-item");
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

  function initWhatsApp() {
    const wa = config.contact?.whatsapp;
    if (!wa) return;
    const gallery = getGallery();
    const message =
      gallery?.whatsappMessage || `Hi! I'd like to discuss a ${gallery?.title || "design"} project.`;
    const url = `https://wa.me/${wa.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`;
    const float = $("#whatsapp-float");
    const galleryWa = $("#gallery-whatsapp");
    if (float) float.href = url;
    if (galleryWa) galleryWa.href = url;
  }

  function initThemeToggle() {
    $("#theme-toggle")?.addEventListener("click", () => {
      const html = document.documentElement;
      const next = html.dataset.theme === "dark" ? "light" : "dark";
      html.dataset.theme = next;
      localStorage.setItem("theme", next);
    });
  }

  function applyThemeFromStorage() {
    const saved = localStorage.getItem("theme");
    const prefersLight = window.matchMedia("(prefers-color-scheme: light)").matches;
    document.documentElement.dataset.theme = saved || (prefersLight ? "light" : "dark");
  }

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
        toggle?.classList.remove("active");
        toggle?.setAttribute("aria-expanded", "false");
      });
    });
  }

  function initHeader() {
    const header = $("#header");
    if (!header) return;
    window.addEventListener(
      "scroll",
      () => header.classList.toggle("scrolled", window.scrollY > 50),
      { passive: true }
    );
  }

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
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
    );
    $$(".reveal").forEach((el) => observer.observe(el));
  }

  function setText(id, text) {
    const el = document.getElementById(id);
    if (el && text != null) el.textContent = text;
  }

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
