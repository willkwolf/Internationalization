const { test, expect } = require("@playwright/test");

test("validar traducciones", async ({ page }) => {
  await page.goto("/");

  const title = page.locator("#title");
  const selector = page.locator("#language");

  await expect(title).toHaveText("Welcome");
  await page.screenshot({ path: 'screenshots/en.png' });

  await selector.selectOption("es");
  await expect(title).toHaveText("Bienvenido");
  await page.screenshot({ path: 'screenshots/es.png' });

  await selector.selectOption("ar");
  await expect(title).toHaveText("مرحبا");
  await page.screenshot({ path: 'screenshots/ar.png' });
});