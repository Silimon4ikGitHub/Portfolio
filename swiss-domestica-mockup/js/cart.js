(function () {
  function cartLines() {
    return SDStorage.getCart()
      .map((line) => {
        const p = SDApp.getProduct(line.id);
        if (!p) return null;
        return { ...line, product: p, lineTotal: p.priceChf * line.qty };
      })
      .filter(Boolean);
  }

  function total(lines) {
    return lines.reduce((s, l) => s + l.lineTotal, 0);
  }

  function renderCart() {
    const list = SDApp.qs("[data-cart-list]");
    const empty = SDApp.qs("[data-cart-empty]");
    const summary = SDApp.qs("[data-cart-summary]");
    const formWrap = SDApp.qs("[data-quote-form-wrap]");
    const confirm = SDApp.qs("[data-confirm]");
    if (!list) return;

    if (confirm && !confirm.hidden) return;

    const lines = cartLines();
    if (empty) empty.hidden = lines.length > 0;
    if (summary) summary.hidden = lines.length === 0;
    if (formWrap) formWrap.hidden = lines.length === 0;

    list.innerHTML = lines
      .map((l) => {
        return (
          '<div class="cart-line" data-line-id="' +
          l.id +
          '">' +
          '<div class="cart-line__info">' +
          "<strong>" +
          SDApp.productName(l.product) +
          "</strong>" +
          "<span>" +
          l.product.brand +
          " · " +
          l.product.model +
          "</span>" +
          '<span class="price">' +
          SDApp.formatChf(l.product.priceChf) +
          ' <span class="price-demo">' +
          SDApp.t("demoPrice") +
          "</span></span>" +
          "</div>" +
          '<div class="cart-line__actions">' +
          '<label>' +
          SDApp.t("qty") +
          ' <input type="number" min="1" value="' +
          l.qty +
          '" data-qty="' +
          l.id +
          '"/></label>' +
          '<button type="button" class="btn btn--ghost" data-remove="' +
          l.id +
          '">' +
          SDApp.t("remove") +
          "</button>" +
          "<strong data-line-total>" +
          SDApp.formatChf(l.lineTotal) +
          "</strong>" +
          "</div></div>"
        );
      })
      .join("");

    const totalEl = SDApp.qs("[data-cart-total]");
    if (totalEl) totalEl.textContent = SDApp.formatChf(total(lines));

    SDApp.qsa("[data-qty]", list).forEach((input) => {
      input.addEventListener("change", () => {
        SDStorage.updateQty(input.getAttribute("data-qty"), input.value);
        renderCart();
      });
      input.addEventListener("input", () => {
        SDStorage.updateQty(input.getAttribute("data-qty"), input.value);
        const linesNow = cartLines();
        const line = linesNow.find((x) => x.id === input.getAttribute("data-qty"));
        const row = input.closest(".cart-line");
        if (row && line) {
          const lt = row.querySelector("[data-line-total]");
          if (lt) lt.textContent = SDApp.formatChf(line.lineTotal);
        }
        const totalEl2 = SDApp.qs("[data-cart-total]");
        if (totalEl2) totalEl2.textContent = SDApp.formatChf(total(linesNow));
      });
    });

    SDApp.qsa("[data-remove]", list).forEach((btn) => {
      btn.addEventListener("click", () => {
        SDStorage.removeFromCart(btn.getAttribute("data-remove"));
        renderCart();
      });
    });
  }

  function showConfirm(ref) {
    const confirm = SDApp.qs("[data-confirm]");
    const formWrap = SDApp.qs("[data-quote-form-wrap]");
    const summary = SDApp.qs("[data-cart-summary]");
    const list = SDApp.qs("[data-cart-list]");
    const empty = SDApp.qs("[data-cart-empty]");
    if (formWrap) formWrap.hidden = true;
    if (summary) summary.hidden = true;
    if (list) list.innerHTML = "";
    if (empty) empty.hidden = true;
    if (confirm) {
      confirm.hidden = false;
      SDApp.qs("[data-confirm-ref]", confirm).textContent = ref;
      SDApp.applyI18n(confirm);
    }
  }

  function wireForm() {
    const form = SDApp.qs("[data-quote-form]");
    if (!form) return;
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const err = SDApp.qs("[data-form-error]");
      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const phone = form.phone.value.trim();
      const locality = form.locality.value.trim();
      const preferred = form.preferred.value;
      const message = form.message.value.trim();
      const consent = form.consent.checked;

      if (!name || !email || !phone || !locality || !preferred) {
        if (err) {
          err.hidden = false;
          err.textContent = SDApp.t("formErrorRequired");
        }
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        if (err) {
          err.hidden = false;
          err.textContent = SDApp.t("formErrorEmail");
        }
        return;
      }
      if (!consent) {
        if (err) {
          err.hidden = false;
          err.textContent = SDApp.t("formErrorConsent");
        }
        return;
      }
      if (err) err.hidden = true;

      const ref =
        "SD-DEMO-" +
        Date.now().toString(36).toUpperCase() +
        "-" +
        Math.floor(Math.random() * 900 + 100);
      // Explicitly demo: clear cart after local confirmation only
      SDStorage.clearCart();
      showConfirm(ref);
      // keep message available for debugging without sending
      console.info("Demo quote (not sent)", {
        ref,
        name,
        email,
        phone,
        locality,
        preferred,
        message
      });
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    if (!SDApp.qs("[data-page='cart']")) return;
    wireForm();
    renderCart();
    document.addEventListener("sd:langchange", () => {
      const confirm = SDApp.qs("[data-confirm]");
      if (confirm && !confirm.hidden) {
        SDApp.applyI18n(confirm);
        return;
      }
      renderCart();
      SDApp.applyI18n(SDApp.qs("[data-quote-form-wrap]") || document);
    });
    document.addEventListener("sd:cartchange", () => {
      const confirm = SDApp.qs("[data-confirm]");
      if (confirm && !confirm.hidden) return;
      renderCart();
    });
  });
})();
