(function () {
  const state = {
    category: "",
    q: "",
    brand: "",
    priceMin: "",
    priceMax: "",
    attr: ""
  };

  function allBrands() {
    return Array.from(new Set((SD_PRODUCTS || []).map((p) => p.brand))).sort();
  }

  function parseParams() {
    const u = new URL(location.href);
    state.category = u.searchParams.get("cat") || "";
    state.q = u.searchParams.get("q") || "";
    state.brand = u.searchParams.get("brand") || "";
    state.priceMin = u.searchParams.get("min") || "";
    state.priceMax = u.searchParams.get("max") || "";
    state.attr = u.searchParams.get("attr") || "";
  }

  function writeParams() {
    const u = new URL(location.href);
    const map = {
      cat: state.category,
      q: state.q,
      brand: state.brand,
      min: state.priceMin,
      max: state.priceMax,
      attr: state.attr
    };
    Object.keys(map).forEach((k) => {
      if (map[k]) u.searchParams.set(k, map[k]);
      else u.searchParams.delete(k);
    });
    history.replaceState(null, "", u.pathname + u.search);
  }

  function attrOptions(category) {
    const products = (SD_PRODUCTS || []).filter(
      (p) => !category || p.category === category
    );
    if (category === "laundry") {
      return Array.from(new Set(products.map((p) => String(p.filter.capacityKg))))
        .sort((a, b) => Number(a) - Number(b))
        .map((v) => ({ value: v, label: v + " kg" }));
    }
    if (category === "dishwashers") {
      return Array.from(new Set(products.map((p) => String(p.filter.widthCm))))
        .sort((a, b) => Number(a) - Number(b))
        .map((v) => ({ value: v, label: v + " cm" }));
    }
    if (category === "cooling") {
      return Array.from(
        new Set(
          products.map((p) => p.filter.type + "|" + p.filter.heightCm)
        )
      ).map((raw) => {
        const [type, h] = raw.split("|");
        const typeLabel = SDApp.t("coolingTypes." + type) || type;
        return { value: raw, label: typeLabel + " · " + h + " cm" };
      });
    }
    if (category === "cooking") {
      return Array.from(new Set(products.map((p) => p.filter.type))).map(
        (type) => ({
          value: type,
          label: SDApp.t("cookingTypes." + type) || type
        })
      );
    }
    if (category === "small") {
      return Array.from(new Set(products.map((p) => p.filter.type))).map(
        (type) => ({
          value: type,
          label: SDApp.t("smallTypes." + type) || type
        })
      );
    }
    return [];
  }

  function matchesAttr(p) {
    if (!state.attr) return true;
    if (p.category === "laundry") return String(p.filter.capacityKg) === state.attr;
    if (p.category === "dishwashers") return String(p.filter.widthCm) === state.attr;
    if (p.category === "cooling")
      return p.filter.type + "|" + p.filter.heightCm === state.attr;
    if (p.category === "cooking" || p.category === "small")
      return p.filter.type === state.attr;
    return true;
  }

  function filtered() {
    const q = state.q.trim().toLowerCase();
    const min = state.priceMin === "" ? null : Number(state.priceMin);
    const max = state.priceMax === "" ? null : Number(state.priceMax);
    return (SD_PRODUCTS || []).filter((p) => {
      if (state.category && p.category !== state.category) return false;
      if (state.brand && p.brand !== state.brand) return false;
      if (min != null && !Number.isNaN(min) && p.priceChf < min) return false;
      if (max != null && !Number.isNaN(max) && p.priceChf > max) return false;
      if (!matchesAttr(p)) return false;
      if (q) {
        const hay = (
          p.brand +
          " " +
          p.model +
          " " +
          SDApp.productName(p) +
          " " +
          SDApp.productShort(p)
        ).toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function renderCategoryTabs() {
    const wrap = SDApp.qs("[data-cat-tabs]");
    if (!wrap) return;
    const cats = ["", "laundry", "dishwashers", "cooling", "cooking", "small"];
    wrap.innerHTML = cats
      .map((c) => {
        const label = c ? SDApp.t("categories." + c) : SDApp.t("categoryAll");
        const active = state.category === c ? " is-active" : "";
        return (
          '<button type="button" class="chip' +
          active +
          '" data-set-cat="' +
          c +
          '">' +
          label +
          "</button>"
        );
      })
      .join("");
    SDApp.qsa("[data-set-cat]", wrap).forEach((btn) => {
      btn.addEventListener("click", () => {
        state.category = btn.getAttribute("data-set-cat") || "";
        state.attr = "";
        syncControls();
        render();
      });
    });
  }

  function syncControls() {
    const brandSel = SDApp.qs("[data-filter-brand]");
    if (brandSel) {
      const brands = allBrands();
      brandSel.innerHTML =
        '<option value="">' +
        SDApp.t("filterBrand") +
        "</option>" +
        brands.map((b) => '<option value="' + b + '">' + b + "</option>").join("");
      brandSel.value = state.brand;
    }

    const attrSel = SDApp.qs("[data-filter-attr]");
    const attrLabel = SDApp.qs("[data-filter-attr-label]");
    const opts = attrOptions(state.category);
    if (attrLabel) {
      attrLabel.textContent = state.category
        ? SDApp.t("filterAttr." + state.category)
        : SDApp.t("filters");
    }
    if (attrSel) {
      attrSel.disabled = !state.category || opts.length === 0;
      attrSel.innerHTML =
        '<option value="">—</option>' +
        opts
          .map((o) => '<option value="' + o.value + '">' + o.label + "</option>")
          .join("");
      attrSel.value = state.attr;
    }

    const min = SDApp.qs("[data-filter-min]");
    const max = SDApp.qs("[data-filter-max]");
    const q = SDApp.qs("[data-filter-q]");
    if (min) min.value = state.priceMin;
    if (max) max.value = state.priceMax;
    if (q) q.value = state.q;
  }

  function renderResults() {
    const grid = SDApp.qs("[data-results]");
    const countEl = SDApp.qs("[data-results-count]");
    const empty = SDApp.qs("[data-empty]");
    if (!grid) return;
    const items = filtered();
    if (countEl) {
      countEl.textContent =
        items.length === 1
          ? SDApp.t("resultsOne")
          : SDApp.t("resultsCount").replace("{n}", String(items.length));
    }
    grid.innerHTML = items.map((p) => SDApp.cardHtml(p)).join("");
    if (empty) empty.hidden = items.length > 0;
  }

  function render() {
    writeParams();
    renderCategoryTabs();
    syncControls();
    renderResults();
  }

  function wire() {
    const form = SDApp.qs("[data-filter-form]");
    if (!form) return;

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      state.q = (SDApp.qs("[data-filter-q]") || {}).value || "";
      state.brand = (SDApp.qs("[data-filter-brand]") || {}).value || "";
      state.priceMin = (SDApp.qs("[data-filter-min]") || {}).value || "";
      state.priceMax = (SDApp.qs("[data-filter-max]") || {}).value || "";
      state.attr = (SDApp.qs("[data-filter-attr]") || {}).value || "";
      render();
    });

    ["data-filter-brand", "data-filter-attr", "data-filter-min", "data-filter-max"].forEach(
      (attr) => {
        const el = SDApp.qs("[" + attr + "]");
        if (!el) return;
        el.addEventListener("change", () => {
          state.brand = (SDApp.qs("[data-filter-brand]") || {}).value || "";
          state.priceMin = (SDApp.qs("[data-filter-min]") || {}).value || "";
          state.priceMax = (SDApp.qs("[data-filter-max]") || {}).value || "";
          state.attr = (SDApp.qs("[data-filter-attr]") || {}).value || "";
          render();
        });
      }
    );

    const reset = SDApp.qs("[data-filter-reset]");
    if (reset) {
      reset.addEventListener("click", () => {
        state.category = "";
        state.q = "";
        state.brand = "";
        state.priceMin = "";
        state.priceMax = "";
        state.attr = "";
        render();
      });
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    if (!SDApp.qs("[data-page='catalog']")) return;
    parseParams();
    wire();
    render();
    document.addEventListener("sd:langchange", render);
  });
})();
