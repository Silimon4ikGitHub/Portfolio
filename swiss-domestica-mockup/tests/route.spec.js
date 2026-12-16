const { test, expect } = require("@playwright/test");
const fs = require("fs");
const path = require("path");

const ART = "/opt/cursor/artifacts";

async function runRoute(page, projectName) {
  await page.addInitScript(() => {
    const c = document.createElement("div");
    c.id = "pw-cursor";
    c.style.cssText =
      "position:fixed;width:18px;height:18px;border:2px solid #f5d000;background:rgba(245,208,0,.35);border-radius:50%;pointer-events:none;z-index:99999;transform:translate(-50%,-50%);transition:top .05s linear,left .05s linear;";
    const mount = () => document.documentElement.appendChild(c);
    if (document.documentElement) mount();
    else document.addEventListener("DOMContentLoaded", mount);
    window.addEventListener(
      "mousemove",
      (e) => {
        c.style.left = e.clientX + "px";
        c.style.top = e.clientY + "px";
      },
      true
    );
    window.addEventListener(
      "mousedown",
      () => {
        c.style.transform = "translate(-50%,-50%) scale(.7)";
      },
      true
    );
    window.addEventListener(
      "mouseup",
      () => {
        c.style.transform = "translate(-50%,-50%) scale(1)";
      },
      true
    );
  });

  await page.goto("./index.html");
  await expect(page.locator(".hero__brand")).toContainText("SWISS");
  await expect(page.locator("[data-featured] .product-card").first()).toBeVisible();
  await page.screenshot({
    path: path.join(ART, `swiss-domestica-home-${projectName}.png`),
    fullPage: true
  });

  await page.goto("./catalogo.html");
  await page.getByRole("button", { name: /Lavastoviglie|Geschirrspüler/ }).click();
  await expect(page.getByTestId("results")).toBeVisible();

  await page.getByTestId("filter-attr").selectOption("45");
  await expect(page.getByTestId("results-count")).toContainText(/1/);
  await expect(page.getByTestId("results").locator(".product-card")).toHaveCount(1);
  await page.screenshot({
    path: path.join(ART, `swiss-domestica-catalogue-filters-${projectName}.png`),
    fullPage: true
  });

  await page.getByTestId("results").locator("a.product-card__link").first().click();
  await expect(page.getByTestId("product-detail")).toBeVisible();
  await expect(page.getByTestId("product-price")).toContainText("Prezzo demo");

  await page.getByTestId("add-to-cart").click();
  await expect(page.locator("[data-cart-count]").first()).toHaveText("1");

  await page.locator('[data-set-lang="de"]').click();
  await expect(page.locator('[data-set-lang="de"]')).toHaveClass(/is-active/);
  await expect(page.locator("[data-cart-count]").first()).toHaveText("1");
  await expect(page.getByTestId("product-price")).toContainText("Demo-Preis");
  await expect(page.getByTestId("add-to-cart")).toContainText("In den Warenkorb");

  await page.getByTestId("cart-link").first().click();
  await expect(page.getByTestId("cart-list").locator(".cart-line")).toHaveCount(1);
  const totalBefore = await page.getByTestId("cart-total").innerText();
  await page.locator('[data-qty="dw-bosch-spv6emx09e"]').fill("2");
  await page.locator('[data-qty="dw-bosch-spv6emx09e"]').dispatchEvent("input");
  await expect(page.locator("[data-cart-count]").first()).toHaveText("2");
  await expect(page.getByTestId("cart-total")).not.toHaveText(totalBefore);
  await expect(page.getByTestId("cart-total")).toContainText("1");
  await page.screenshot({
    path: path.join(ART, `swiss-domestica-cart-${projectName}.png`),
    fullPage: true
  });

  await expect(page.getByTestId("request-quote")).toHaveText("Offerte anfragen");

  await page.getByTestId("form-name").fill("Maria Muster");
  await page.getByTestId("form-email").fill("maria@example.ch");
  await page.getByTestId("form-phone").fill("079 000 00 00");
  await page.getByTestId("form-locality").fill("Poschiavo");
  await page.getByTestId("form-preferred").selectOption("email");
  await page.getByTestId("form-message").fill("Bitte Offerte für Geschirrspüler.");
  await page.getByTestId("form-consent").check();
  await page.getByTestId("request-quote").click();

  await expect(page.getByTestId("demo-confirm")).toBeVisible();
  await expect(page.getByTestId("demo-confirm")).toContainText(
    "Es wurde keine Nachricht an Swiss Domestica gesendet"
  );
  await expect(page.getByTestId("confirm-ref")).not.toHaveText("");

  await page.locator('[data-set-lang="it"]').click();
  await expect(page.getByTestId("demo-confirm")).toContainText(
    "Nessun messaggio è stato inviato"
  );
}

test.describe("Swiss Domestica route", () => {
  test.beforeAll(() => {
    fs.mkdirSync(ART, { recursive: true });
  });

  test("home → dishwasher → cart → quote demo", async ({ page }, testInfo) => {
    await runRoute(page, testInfo.project.name);
  });

  test.afterEach(async ({}, testInfo) => {
    const dest =
      testInfo.project.name === "mobile"
        ? path.join(ART, "swiss-domestica-mobile-route.webm")
        : path.join(ART, "swiss-domestica-desktop-route.webm");
    const video = testInfo.attachments.find((a) => a.name === "video");
    if (video && video.path && fs.existsSync(video.path)) {
      fs.copyFileSync(video.path, dest);
      return;
    }
    // Fallback: Playwright outputDir video.webm
    const rawRoot = path.join(ART, "pw-raw");
    if (!fs.existsSync(rawRoot)) return;
    const dirs = fs.readdirSync(rawRoot).filter((d) => d.includes(testInfo.project.name));
    for (const d of dirs) {
      const candidate = path.join(rawRoot, d, "video.webm");
      if (fs.existsSync(candidate)) {
        fs.copyFileSync(candidate, dest);
        break;
      }
    }
  });
});
