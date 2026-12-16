(function () {
  function render() {
    const root = SDApp.qs("[data-page='product']");
    if (!root) return;
    const id = new URL(location.href).searchParams.get("id");
    const p = SDApp.getProduct(id);
    const missing = SDApp.qs("[data-product-missing]");
    const main = SDApp.qs("[data-product-main]");
    if (!p) {
      if (main) main.hidden = true;
      if (missing) missing.hidden = false;
      return;
    }
    if (missing) missing.hidden = true;
    if (main) main.hidden = false;

    SDApp.qs("[data-product-media]").innerHTML = SDApp.illustrationSvg(
      p.illustration
    );
    SDApp.qs("[data-product-brand]").textContent = p.brand;
    SDApp.qs("[data-product-name]").textContent = SDApp.productName(p);
    SDApp.qs("[data-product-model]").textContent = p.model;
    SDApp.qs("[data-product-short]").textContent = SDApp.productShort(p);
    SDApp.qs("[data-product-price]").innerHTML =
      SDApp.formatChf(p.priceChf) +
      ' <span class="price-demo">' +
      SDApp.t("demoPrice") +
      "</span>";

    const specs = SDApp.productSpecs(p);
    SDApp.qs("[data-product-specs]").innerHTML = specs
      .map(
        (s) =>
          "<li><span>" + s.label + "</span><strong>" + s.value + "</strong></li>"
      )
      .join("");

    const link = SDApp.qs("[data-product-source]");
    link.href = p.sourceUrl;
    link.textContent = SDApp.t("manufacturerSource");

    const btn = SDApp.qs("[data-add-cart]");
    btn.onclick = () => {
      SDStorage.addToCart(p.id, 1);
      btn.textContent = SDApp.t("addedToCart");
      setTimeout(() => {
        btn.textContent = SDApp.t("addToCart");
      }, 1200);
    };
    btn.textContent = SDApp.t("addToCart");

    document.title = SDApp.productName(p) + " · Swiss Domestica";
  }

  document.addEventListener("DOMContentLoaded", () => {
    if (!SDApp.qs("[data-page='product']")) return;
    render();
    document.addEventListener("sd:langchange", render);
  });
})();
