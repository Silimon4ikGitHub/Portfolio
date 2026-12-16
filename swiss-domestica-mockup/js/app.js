(function (global) {
  function t(key) {
    const lang = SDStorage.getLang();
    const dict = (window.SD_I18N && SD_I18N[lang]) || SD_I18N.it;
    const parts = key.split(".");
    let cur = dict;
    for (const p of parts) {
      if (cur == null) return key;
      cur = cur[p];
    }
    return cur == null ? key : cur;
  }

  function formatChf(amount) {
    return (
      "CHF " +
      Number(amount).toLocaleString("de-CH", {
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
      })
    );
  }

  function getProduct(id) {
    return (window.SD_PRODUCTS || []).find((p) => p.id === id) || null;
  }

  function productName(p) {
    const lang = SDStorage.getLang();
    return (p.name && p.name[lang]) || p.model;
  }

  function productShort(p) {
    const lang = SDStorage.getLang();
    return (p.short && p.short[lang]) || "";
  }

  function productSpecs(p) {
    const lang = SDStorage.getLang();
    return (p.specs && p.specs[lang]) || [];
  }

  function qs(sel, root) {
    return (root || document).querySelector(sel);
  }

  function qsa(sel, root) {
    return Array.from((root || document).querySelectorAll(sel));
  }

  function illustrationSvg(kind) {
    const label = t("illustrationLabel");
    const common =
      'xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 220" role="img"';
    const frame =
      '<rect width="320" height="220" fill="#111"/><rect x="12" y="12" width="296" height="196" fill="#1a1a1a" stroke="#F5D000" stroke-width="2"/>';
    const caption =
      '<text x="160" y="200" text-anchor="middle" fill="#F5D000" font-family="DM Sans, sans-serif" font-size="11">' +
      label +
      "</text>";
    const body = {
      washer:
        '<rect x="90" y="40" width="140" height="140" rx="8" fill="#2a2a2a" stroke="#eee" stroke-width="2"/><circle cx="160" cy="110" r="48" fill="#111" stroke="#F5D000" stroke-width="3"/><circle cx="160" cy="110" r="28" fill="#333"/>',
      dryer:
        '<rect x="90" y="40" width="140" height="140" rx="8" fill="#2a2a2a" stroke="#eee" stroke-width="2"/><circle cx="160" cy="110" r="48" fill="#111" stroke="#aaa" stroke-width="3"/><path d="M130 110 h60" stroke="#F5D000" stroke-width="2"/>',
      dishwasher:
        '<rect x="100" y="35" width="120" height="150" rx="4" fill="#2a2a2a" stroke="#eee" stroke-width="2"/><rect x="110" y="50" width="100" height="20" fill="#111"/><line x1="120" y1="90" x2="200" y2="90" stroke="#F5D000" stroke-width="2"/><line x1="120" y1="110" x2="200" y2="110" stroke="#666" stroke-width="2"/><line x1="120" y1="130" x2="200" y2="130" stroke="#666" stroke-width="2"/>',
      fridge:
        '<rect x="105" y="30" width="110" height="160" rx="4" fill="#2a2a2a" stroke="#eee" stroke-width="2"/><line x1="105" y1="110" x2="215" y2="110" stroke="#F5D000" stroke-width="2"/><rect x="195" y="55" width="6" height="28" fill="#aaa"/><rect x="195" y="130" width="6" height="28" fill="#aaa"/>',
      oven:
        '<rect x="85" y="45" width="150" height="130" rx="4" fill="#2a2a2a" stroke="#eee" stroke-width="2"/><rect x="100" y="70" width="120" height="80" fill="#111" stroke="#F5D000" stroke-width="2"/><circle cx="120" cy="58" r="5" fill="#F5D000"/><circle cx="140" cy="58" r="5" fill="#666"/>',
      hob:
        '<rect x="70" y="70" width="180" height="90" rx="4" fill="#1a1a1a" stroke="#eee" stroke-width="2"/><circle cx="115" cy="105" r="22" fill="none" stroke="#F5D000" stroke-width="2"/><circle cx="175" cy="105" r="22" fill="none" stroke="#666" stroke-width="2"/><circle cx="145" cy="130" r="14" fill="none" stroke="#666" stroke-width="2"/>',
      coffee:
        '<rect x="110" y="50" width="100" height="120" rx="8" fill="#2a2a2a" stroke="#eee" stroke-width="2"/><rect x="125" y="65" width="70" height="40" rx="4" fill="#111" stroke="#F5D000"/><rect x="140" y="130" width="40" height="25" fill="#111"/><ellipse cx="160" cy="165" rx="28" ry="8" fill="#333"/>',
      mixer:
        '<rect x="130" y="40" width="60" height="50" rx="6" fill="#2a2a2a" stroke="#F5D000" stroke-width="2"/><rect x="145" y="90" width="12" height="40" fill="#aaa"/><ellipse cx="151" cy="150" rx="45" ry="20" fill="#2a2a2a" stroke="#eee" stroke-width="2"/>'
    };
    return (
      "<svg " +
      common +
      ' aria-label="' +
      label +
      '">' +
      frame +
      (body[kind] || body.washer) +
      caption +
      "</svg>"
    );
  }

  function applyI18n(root) {
    qsa("[data-i18n]", root).forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const val = t(key);
      if (typeof val === "string") el.textContent = val;
    });
    qsa("[data-i18n-placeholder]", root).forEach((el) => {
      el.setAttribute("placeholder", t(el.getAttribute("data-i18n-placeholder")));
    });
    document.documentElement.lang = SDStorage.getLang();
  }

  function updateCartBadge() {
    const n = SDStorage.cartCount();
    qsa("[data-cart-count]").forEach((el) => {
      el.textContent = String(n);
      el.hidden = n === 0;
    });
  }

  function setActiveLangButtons() {
    const lang = SDStorage.getLang();
    qsa("[data-set-lang]").forEach((btn) => {
      const on = btn.getAttribute("data-set-lang") === lang;
      btn.classList.toggle("is-active", on);
      btn.setAttribute("aria-pressed", on ? "true" : "false");
    });
  }

  function wireShell() {
    qsa("[data-set-lang]").forEach((btn) => {
      btn.addEventListener("click", () => {
        SDStorage.setLang(btn.getAttribute("data-set-lang"));
        setActiveLangButtons();
        document.dispatchEvent(new CustomEvent("sd:langchange"));
      });
    });

    const toggle = qs("[data-nav-toggle]");
    const panel = qs("[data-nav-panel]");
    if (toggle && panel) {
      toggle.addEventListener("click", () => {
        const open = panel.classList.toggle("is-open");
        toggle.setAttribute("aria-expanded", open ? "true" : "false");
      });
    }

    document.addEventListener("sd:cartchange", updateCartBadge);
    document.addEventListener("sd:langchange", () => {
      applyI18n(document);
      updateCartBadge();
      setActiveLangButtons();
    });

    applyI18n(document);
    updateCartBadge();
    setActiveLangButtons();
  }

  function cardHtml(p) {
    const offer = p.offer
      ? '<span class="badge-offer">' + t("offerBadge") + "</span>"
      : "";
    return (
      '<article class="product-card">' +
      '<a class="product-card__link" href="prodotto.html?id=' +
      encodeURIComponent(p.id) +
      '">' +
      '<div class="product-card__media">' +
      illustrationSvg(p.illustration) +
      offer +
      "</div>" +
      '<div class="product-card__body">' +
      '<p class="product-card__brand">' +
      p.brand +
      "</p>" +
      "<h3>" +
      productName(p) +
      "</h3>" +
      '<p class="product-card__short">' +
      productShort(p) +
      "</p>" +
      '<p class="price">' +
      formatChf(p.priceChf) +
      ' <span class="price-demo">' +
      t("demoPrice") +
      "</span></p>" +
      "</div></a></article>"
    );
  }

  global.SDApp = {
    t,
    formatChf,
    getProduct,
    productName,
    productShort,
    productSpecs,
    qs,
    qsa,
    illustrationSvg,
    applyI18n,
    updateCartBadge,
    wireShell,
    cardHtml
  };
})(window);

document.addEventListener("DOMContentLoaded", () => {
  SDApp.wireShell();
});
