(function (global) {
  const SVGS = {
    washer: `<svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect x="22" y="14" width="76" height="92" rx="6" stroke="#A0A0A0" stroke-width="2"/><circle cx="60" cy="62" r="28" stroke="#FAFF00" stroke-width="2"/><circle cx="60" cy="62" r="16" stroke="#A0A0A0" stroke-width="1.5"/><circle cx="36" cy="28" r="3" fill="#FAFF00"/><circle cx="46" cy="28" r="3" fill="#2A2A2A" stroke="#A0A0A0"/></svg>`,
    dryer: `<svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect x="22" y="14" width="76" height="92" rx="6" stroke="#A0A0A0" stroke-width="2"/><circle cx="60" cy="62" r="28" stroke="#FAFF00" stroke-width="2"/><path d="M48 62c4-8 20-8 24 0s-4 16-12 16-16-8-12-16z" stroke="#A0A0A0" stroke-width="1.5"/><rect x="34" y="24" width="20" height="6" rx="1" stroke="#A0A0A0"/></svg>`,
    dishwasher: `<svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect x="28" y="12" width="64" height="96" rx="4" stroke="#A0A0A0" stroke-width="2"/><rect x="36" y="28" width="48" height="68" stroke="#FAFF00" stroke-width="1.5"/><line x1="36" y1="48" x2="84" y2="48" stroke="#2A2A2A"/><line x1="36" y1="68" x2="84" y2="68" stroke="#2A2A2A"/><circle cx="60" cy="20" r="2.5" fill="#FAFF00"/></svg>`,
    fridge: `<svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect x="32" y="10" width="56" height="100" rx="4" stroke="#A0A0A0" stroke-width="2"/><line x1="32" y1="48" x2="88" y2="48" stroke="#FAFF00" stroke-width="1.5"/><line x1="78" y1="22" x2="78" y2="40" stroke="#A0A0A0"/><line x1="78" y1="58" x2="78" y2="92" stroke="#A0A0A0"/></svg>`,
    oven: `<svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect x="24" y="18" width="72" height="84" rx="4" stroke="#A0A0A0" stroke-width="2"/><rect x="34" y="40" width="52" height="48" stroke="#FAFF00" stroke-width="1.5"/><circle cx="40" cy="28" r="3" stroke="#A0A0A0"/><circle cx="52" cy="28" r="3" stroke="#A0A0A0"/><circle cx="64" cy="28" r="3" fill="#FAFF00"/></svg>`,
    hob: `<svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect x="18" y="32" width="84" height="56" rx="4" stroke="#A0A0A0" stroke-width="2"/><circle cx="42" cy="52" r="12" stroke="#FAFF00"/><circle cx="78" cy="52" r="12" stroke="#FAFF00"/><circle cx="42" cy="78" r="8" stroke="#A0A0A0"/><circle cx="78" cy="78" r="8" stroke="#A0A0A0"/></svg>`,
    coffee: `<svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect x="30" y="20" width="60" height="80" rx="6" stroke="#A0A0A0" stroke-width="2"/><rect x="40" y="32" width="40" height="18" stroke="#FAFF00"/><path d="M48 70h24v18H48z" stroke="#A0A0A0"/><path d="M55 64c2 4 8 4 10 0" stroke="#FAFF00"/></svg>`,
    mixer: `<svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M40 30h28v20H40z" stroke="#A0A0A0" stroke-width="2"/><path d="M54 50v12" stroke="#FAFF00" stroke-width="2"/><ellipse cx="54" cy="82" rx="22" ry="16" stroke="#A0A0A0" stroke-width="2"/><circle cx="78" cy="36" r="6" stroke="#FAFF00"/></svg>`
  };

  function svgFor(key) {
    return SVGS[key] || SVGS.washer;
  }

  function mediaHtml(illustration, offer, offerLabel, illustLabel) {
    const badge = offer
      ? `<span class="badge-offer">${escapeHtml(offerLabel || "Offerta demo")}</span>`
      : "";
    return `<div class="product-card__media">${badge}${svgFor(illustration)}<span class="illust-label">${escapeHtml(illustLabel || "Illustrazione / Abbildung")}</span></div>`;
  }

  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatChf(n) {
    return new Intl.NumberFormat("de-CH", {
      style: "currency",
      currency: "CHF",
      maximumFractionDigits: 0
    }).format(n);
  }

  global.SDIllustrations = { svgFor, mediaHtml, escapeHtml, formatChf };
})(window);
