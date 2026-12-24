import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

const box = (page: Page) => page.getByRole("textbox", { name: /company name/i });
const rows = (page: Page) => page.locator("[data-result]");
const details = (page: Page) => page.getByRole("dialog", { name: "Company details" });

// Any browser error fails the test it happens in.
test.beforeEach(async ({ page }) => {
  page.on("pageerror", (e) => { throw e; });
  page.on("console", (m) => { if (m.type() === "error") throw new Error(m.text()); });
});

test("misspelt name to company details and back", async ({ page }) => {
  await page.goto("/");
  await box(page).fill("zefirus helthcare");
  await expect(page.getByRole("status")).toContainText("Showing 4 companies for “Zephyrus Healthcare”");
  await expect(rows(page)).toHaveCount(4);
  await rows(page).first().click();
  await expect(details(page)).toContainText("Zephyrus Healthcare Private Limited");
  await page.goBack();
  await expect(details(page)).toBeHidden();
  await expect(box(page)).toHaveValue("zefirus helthcare");
});

test("every example on the start page works", async ({ page }) => {
  for (const q of ["zefirus helthcare", "Quillon Foods", "Indrayani Chemicals", "116303"]) {
    await page.goto("/");
    await page.getByRole("button", { name: q }).click();
    await expect(rows(page).first()).toBeVisible();
  }
});

test("companies that share a name are listed separately under it", async ({ page }) => {
  await page.goto("/?q=manthan+logistics+pvt+ltd");
  const group = page.locator("[data-results] > li").first();
  await expect(group).toContainText("5 companies have this name");
  await expect(group.locator("[data-result]")).toHaveCount(5);
});

test("an old name shows the current one", async ({ page }) => {
  await page.goto("/?q=Quillon+Foods+Private+Limited");
  await expect(page.locator("[data-results] > li").first()).toContainText("Indrayani Foods Private Limited");
  await expect(rows(page).first()).toContainText("Formerly Quillon Foods Private Limited");
});

test("filters combine, survive a reload and clear", async ({ page, isMobile }) => {
  await page.goto("/?q=manthan+logistics");
  await expect(rows(page)).toHaveCount(7);
  if (isMobile) await page.getByRole("button", { name: "Filters" }).click();
  await page.getByRole("checkbox", { name: /^Telangana/ }).check();
  await page.getByRole("checkbox", { name: /^Active/ }).check();
  if (isMobile) await page.getByRole("button", { name: "Show 2 companies" }).click();
  await expect(rows(page)).toHaveCount(2);
  await page.reload();
  await expect(rows(page)).toHaveCount(2);
  await page.getByRole("button", { name: "Clear filters" }).click();
  await expect(rows(page)).toHaveCount(7);
});

test("filters that hide every match say so and offer a way out", async ({ page }) => {
  await page.goto("/?q=manthan+logistics&state=Gujarat");
  await expect(page.getByRole("heading", { name: "Your filters are hiding the matches" })).toBeVisible();
  await page.getByRole("main").getByRole("button", { name: "Clear filters" }).last().click();
  await expect(rows(page)).toHaveCount(7);
});

test("places, years and statuses typed with the name are understood", async ({ page }) => {
  await page.goto("/?q=devgiri+chemicals+tamil+nadu");
  await expect(page.getByRole("status")).toContainText("2 companies for “devgiri chemicals” in Tamil Nadu");
  await expect(rows(page)).toHaveCount(2);
  await page.goto("/?q=manthan+logistics+mumbai");
  await expect(page.getByRole("region", { name: "Results" })).toContainText("“Mumbai” was read as Maharashtra");
  await page.goto("/?q=manthan+logistics+gujarat");
  await page.getByRole("button", { name: "Show all 7" }).click();
  await expect(rows(page)).toHaveCount(7);
});

test("says how to tell twins apart, and warns about reused names", async ({ page }) => {
  await page.goto("/?q=vasundhra+healthcare+pvt+ltd");
  await expect(page.locator("[data-results] > li").first()).toContainText("Each was incorporated in a different year.");
  await expect(page.getByRole("region", { name: "Results" })).toContainText("2 companies are called this now, and 1 used to be.");
});

test("admits when only the company number separates two companies", async ({ page }) => {
  await page.goto("/?q=everline+agro+private+limited");
  await expect(page.locator("[data-results] > li").first()).toContainText("Same state and year, so only the company number separates them.");
});

test("gives no advice about a group that is only partly shown", async ({ page }) => {
  await page.goto("/?q=manthan+logistics+private+limited&status=Amalgamated");
  const group = page.locator("[data-results] > li").first();
  await expect(group).toContainText("Compare all 5 companies with this name");
  await expect(group).not.toContainText("Each ");
});

test("details warn that another company used to have the name", async ({ page }) => {
  await page.goto("/?company=U80635KL2019PTC169733");
  await expect(details(page)).toContainText("Another company used to have this name");
  await details(page).getByRole("button", { name: /Westbrooke Foods/ }).click();
  await expect(details(page).getByRole("heading", { level: 2 })).toHaveText("Westbrooke Foods Private Limited");
});

test("a screen reader hears what every value means, for all 600 companies", async ({ page }) => {
  const heard = new Set<string>();
  for (const status of ["Active", "Amalgamated", "Strike Off", "Under Liquidation"]) {
    await page.goto(`/?status=${encodeURIComponent(status)}`);
    const more = page.getByRole("button", { name: "Show more companies" });
    await expect(rows(page).first()).toBeVisible();
    while (await more.isVisible()) await more.click();
    const tree = await page.locator("[data-results]").ariaSnapshot();
    for (const [, raw] of tree.matchAll(/- link "(.+?)"/g)) {
      // Browsers add a space around visually hidden text. It is never spoken.
      const name = raw!.replaceAll(" ,", ",");
      expect(name).toMatch(/^.+ Limited, state [A-Z][A-Za-z ]+, incorporated \d{4}, status [A-Z][A-Za-z ]+, company number U\d{5}[A-Z]{2}\d{4}P[TL]C\d{6}(, Formerly .+)?$/);
      heard.add(name.match(/U\d{5}[A-Z]{2}\d{4}P[TL]C\d{6}/)![0]);
    }
  }
  expect(heard.size).toBe(600);
});

test("rows belong to a list named after their company name", async ({ page }) => {
  await page.goto("/?q=manthan+logistics+private+limited");
  const group = page.getByRole("list", { name: "Manthan Logistics Private Limited", exact: true });
  await expect(group.getByRole("listitem")).toHaveCount(5);
});

test("a mistyped number marks the characters that differ", async ({ page }) => {
  await page.goto("/?q=U52469TN2007PTC116033");
  await expect(page.getByRole("status")).toContainText("No company has that exact number");
  await expect(rows(page).first().locator("mark")).toHaveText(["3", "0"]);
  await expect(rows(page).first()).toContainText("differs from what you typed at characters 19 and 20");
  await page.getByRole("button", { name: "Compare all 5 companies with this name" }).click();
  await expect(page.locator("[data-results] > li").first().locator("[data-result]")).toHaveCount(5);
});

for (const [what, q, message] of [
  ["nonsense", "asdfghjkl", /No company matches/],
  ["symbols only", "!!! ???", /Type letters or numbers/],
  ["unknown number", "U99999ZZ1900PTC999999", /No company has that number/],
  ["very long text", "devgiri ".repeat(200), /too long to be a company name/],
  ["one very long word", "x".repeat(119), /No company matches/],
] as const)
  test(`${what} explains itself and stays inside the screen`, async ({ page }) => {
    await page.goto("/");
    await box(page).fill(q);
    await expect(page.getByRole("heading", { name: message })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  });

test("spaces alone keep the start page", async ({ page }) => {
  await page.goto("/");
  await box(page).fill("    ");
  await expect(page.getByRole("heading", { name: "Try an example" })).toBeVisible();
});

test("works from the keyboard", async ({ page, isMobile }) => {
  test.skip(isMobile, "phones have no arrow keys");
  await page.goto("/");
  await expect.poll(async () => {
    await page.keyboard.press("/");
    return box(page).evaluate((el) => document.activeElement === el);
  }).toBe(true);
  await page.keyboard.type("indrayani chemicals");
  await expect(rows(page)).toHaveCount(5);
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("ArrowDown");
  await expect(rows(page).nth(1)).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(details(page)).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(details(page)).toBeHidden();
  await expect(rows(page).nth(1)).toBeFocused();
});

test("theme follows the device, then remembers the choice", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/");
  const theme = () => page.locator("html").getAttribute("data-theme");
  expect(await theme()).toBe("dark");
  await page.getByRole("button", { name: "Light theme" }).click();
  await page.reload();
  expect(await theme()).toBe("light");
});

test("copies the company number", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/?q=116303&company=U52469TN2007PTC116303");
  await page.getByRole("button", { name: "Copy number" }).click();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe("U52469TN2007PTC116303");
  await page.getByRole("button", { name: "Copy details" }).click();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toContain("Formerly: Udayan Chemicals Pvt Ltd\nCompany number: U52469TN2007PTC116303");
});

test("nothing scrolls sideways at any common width", async ({ page }) => {
  const long = "/?q=vasundhra+healthcare";
  for (const width of [320, 360, 390, 768, 1024, 1280, 1920])
    for (const url of ["/", "/?q=manthan+logistics+mumbai", long, `${long}&company=U80635KL2019PTC169733`]) {
      await page.setViewportSize({ width, height: 800 });
      await page.goto(url);
      await page.waitForTimeout(250);
      const wide = await page.evaluate(() =>
        [...document.querySelectorAll<HTMLElement>("body, main, dialog[open], dialog[open] dd, [data-result]")]
          .filter((e) => e.scrollWidth > e.clientWidth + 1).map((e) => `${e.tagName}: ${e.innerText.slice(0, 40)}`));
      expect(wide, `${url} at ${width}px`).toEqual([]);
    }
});

test("company names always have room to be read", async ({ page }) => {
  for (const width of [320, 768, 1024, 1100, 1279, 1280, 1440]) {
    await page.setViewportSize({ width, height: 800 });
    await page.goto("/?q=manthan+logistics+mumbai");
    const name = await rows(page).first().locator("xpath=ancestor::li[2]").getByRole("heading").boundingBox();
    expect(name!.height, `name at ${width}px`).toBeLessThan(50); // two lines at most
  }
});

test("the tab is named after the search, then the company", async ({ page }) => {
  await page.goto("/?q=manthan+logistics+mumbai");
  await expect(page).toHaveTitle("manthan logistics mumbai | FileSure");
  await rows(page).first().click();
  await expect(page).toHaveTitle("Manthan Logistics Private Limited | FileSure");
});

test("passes automated accessibility checks in both themes", async ({ page }) => {
  for (const colorScheme of ["light", "dark"] as const) {
    await page.emulateMedia({ colorScheme });
    for (const url of ["/", "/?q=manthan+logistics&status=Active", "/?q=asdfghjkl", "/?q=vasundhra+healthcare+pvt+ltd", "/?q=manthan+logistics+mumbai", "/?q=zefirus+helthcare", "/?q=indrayani&company=U28295RJ2014PTC169596"]) {
      await page.goto(url);
      await page.waitForTimeout(300);
      const { violations } = await new AxeBuilder({ page }).analyze();
      expect(violations.map((v) => `${v.id}: ${v.nodes[0]?.html}`), `${url} ${colorScheme}`).toEqual([]);
    }
  }
});
