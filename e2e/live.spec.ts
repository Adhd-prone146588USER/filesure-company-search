import { expect, test } from "@playwright/test";

test("preview is reachable and identifies itself", async ({ page }) => {
  const response = await page.goto("/");
  expect(response?.ok()).toBeTruthy();
  await expect(page).toHaveTitle(/FileSure/);
  await expect(page.getByRole("textbox", { name: /company name/i })).toBeVisible();
});

test("live preview explains the Everline same-name edge case", async ({ page }) => {
  await page.goto("/?q=everline+agro+private+limited");
  await expect(page.locator("[data-results] > li").first()).toContainText(
    "Same state and year, so only the company number separates them.",
  );
  await expect(page.locator("[data-result]").first()).toBeVisible();
});

test("live preview discovers a former company name", async ({ page }) => {
  await page.goto("/?q=Quillon+Foods+Private+Limited");
  await expect(page.locator("[data-results] > li").first()).toContainText(
    "Indrayani Foods Private Limited",
  );
  await expect(page.locator("[data-result]").first()).toContainText(
    "Formerly Quillon Foods Private Limited",
  );
});

test("live preview opens a company record by company number", async ({ page }) => {
  await page.goto("/?company=U80635KL2019PTC169733");
  await expect(page.getByRole("dialog", { name: "Company details" })).toBeVisible();
  await expect(page.getByRole("dialog", { name: "Company details" })).toContainText(
    "U80635KL2019PTC169733",
  );
});
