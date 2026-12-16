(function () {
  function renderFeatured() {
    const wrap = SDApp.qs("[data-featured]");
    if (!wrap || !window.SD_HOME) return;
    const ids = SD_HOME.featuredProductIds || [];
    const products = ids.map((id) => SDApp.getProduct(id)).filter(Boolean);
    wrap.innerHTML = products.map((p) => SDApp.cardHtml(p)).join("");
  }

  function renderOffers() {
    const wrap = SDApp.qs("[data-offers]");
    if (!wrap || !window.SD_HOME) return;
    const ids = SD_HOME.offerProductIds || [];
    const products = ids.map((id) => SDApp.getProduct(id)).filter(Boolean);
    wrap.innerHTML = products
      .map((p) => {
        return (
          '<a class="offer-tile" href="prodotto.html?id=' +
          encodeURIComponent(p.id) +
          '">' +
          '<span class="badge-offer">' +
          SDApp.t("offerBadge") +
          "</span>" +
          "<strong>" +
          SDApp.productName(p) +
          "</strong>" +
          '<span class="price">' +
          SDApp.formatChf(p.priceChf) +
          ' <span class="price-demo">' +
          SDApp.t("demoPrice") +
          "</span></span>" +
          "</a>"
        );
      })
      .join("");
  }

  function renderNews() {
    const list = SDApp.qs("[data-news-list]");
    if (!list || !window.SD_HOME) return;
    const lang = SDStorage.getLang();
    list.innerHTML = (SD_HOME.news || [])
      .map((n) => {
        const c = n[lang] || n.it;
        return (
          '<article class="news-item" data-news-id="' +
          n.id +
          '">' +
          "<h3>" +
          c.title +
          "</h3>" +
          "<p>" +
          c.summary +
          "</p>" +
          '<button type="button" class="btn btn--ghost" data-open-news="' +
          n.id +
          '">' +
          SDApp.t("newsRead") +
          "</button>" +
          '<div class="news-detail" hidden data-news-detail="' +
          n.id +
          '"><p>' +
          c.body +
          "</p></div>" +
          "</article>"
        );
      })
      .join("");

    SDApp.qsa("[data-open-news]", list).forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-open-news");
        const detail = SDApp.qs('[data-news-detail="' + id + '"]', list);
        if (!detail) return;
        const open = detail.hasAttribute("hidden");
        detail.toggleAttribute("hidden", !open);
        btn.setAttribute("aria-expanded", open ? "true" : "false");
      });
    });
  }

  function renderHero() {
    if (!window.SD_HOME) return;
    const lang = SDStorage.getLang();
    const hero = SD_HOME.hero[lang] || SD_HOME.hero.it;
    const title = SDApp.qs("[data-hero-title]");
    const lead = SDApp.qs("[data-hero-lead]");
    const cta = SDApp.qs("[data-hero-cta]");
    if (title) title.textContent = hero.title;
    if (lead) lead.textContent = hero.lead;
    if (cta) cta.textContent = hero.cta;
  }

  function refresh() {
    renderHero();
    renderFeatured();
    renderOffers();
    renderNews();
  }

  document.addEventListener("DOMContentLoaded", () => {
    if (!SDApp.qs("[data-page='home']")) return;
    refresh();
    document.addEventListener("sd:langchange", refresh);
  });
})();
