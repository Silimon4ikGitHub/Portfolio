(function () {
  function render() {
    const id = new URLSearchParams(location.search).get("id");
    const p = SDApp.productById(id);
    const root = document.querySelector("[data-product]");
    if (!root) return;

    if (!p) {
      root.innerHTML = `<p class="empty-state">${SDIllustrations.escapeHtml(SDApp.t("emptyState"))}</p>
        <p><a class="btn btn--ghost" href="catalogo.html">${SDIllustrations.escapeHtml(SDApp.t("backToResults"))}</a></p>`;
      return;
    }

    const lang = SDStorage.getLang();
    const name = p.name[lang] || p.name.it;
    const short = p.short[lang] || p.short.it;
    const specs = (p.specs && (p.specs[lang] || p.specs.it)) || [];

    root.innerHTML = `
      <p><a href="catalogo.html?cat=${encodeURIComponent(p.category)}" data-i18n="backToResults">${SDIllustrations.escapeHtml(SDApp.t("backToResults"))}</a></p>
      <div class="product-detail">
        <div class="product-detail__media">
          ${p.offer ? `<span class="badge-offer">${SDIllustrations.escapeHtml(SDApp.t("offerBadge"))}</span>` : ""}
          ${SDIllustrations.svgFor(p.illustration)}
          <span class="illust-label">${SDIllustrations.escapeHtml(SDApp.t("illustrationLabel"))}</span>
        </div>
        <div>
          <div class="product-card__brand">${SDIllustrations.escapeHtml(p.brand)}</div>
          <h1>${SDIllustrations.escapeHtml(name)}</h1>
          <p class="note-quiet">${SDIllustrations.escapeHtml(short)}</p>
          <div class="price-row" style="margin:1rem 0">
            <p class="price">${SDIllustrations.formatChf(p.priceChf)}</p>
            <span class="tag-demo">${SDIllustrations.escapeHtml(SDApp.t("demoPrice"))}</span>
          </div>
          <h2 style="font-size:1rem;margin:0">${SDIllustrations.escapeHtml(SDApp.t("keySpecs"))}</h2>
          <ul class="specs">
            ${specs
              .map(
                (s) =>
                  `<li><span>${SDIllustrations.escapeHtml(s.label)}</span><span>${SDIllustrations.escapeHtml(s.value)}</span></li>`
              )
              .join("")}
          </ul>
          <button type="button" class="btn btn--primary" data-add>${SDIllustrations.escapeHtml(SDApp.t("addToCart"))}</button>
          <p class="note-quiet" data-add-msg hidden></p>
          <p class="note-quiet">${lang === "de" ? "Kein Online-Zahlung — Sie fordern eine Offerte an." : "Nessun pagamento online — richiederai un preventivo."}</p>
          <p><a href="${SDIllustrations.escapeHtml(p.sourceUrl)}" target="_blank" rel="noopener noreferrer">${SDIllustrations.escapeHtml(SDApp.t("manufacturerSource"))}</a></p>
        </div>
      </div>`;

    const addBtn = root.querySelector("[data-add]");
    const msg = root.querySelector("[data-add-msg]");
    addBtn.addEventListener("click", () => {
      SDStorage.addToCart(p.id, 1);
      msg.hidden = false;
      msg.textContent = SDApp.t("addedToCart");
    });
  }

  document.addEventListener("DOMContentLoaded", render);
  document.addEventListener("sd:langchange", render);
})();
