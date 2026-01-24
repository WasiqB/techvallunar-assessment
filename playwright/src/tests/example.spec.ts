import { expect, test } from "@playwright/test";
import type { TestData } from "@tv/libs/types";
import { HomePage } from "@tv/pages/home.page";

const testData: TestData[] = [
  {
    menuName: "Parfum",
    subMenu: "SALE",
    filters: [
      {
        filterName: "Produktart",
        options: ["Eau de Parfum"],
      },
      {
        filterName: "Marke",
        options: ["CALVIN KLEIN", "Alyssa Ashley"],
      },
      {
        filterName: "Für Wen",
        options: ["Unisex"],
      },
      {
        filterName: "Geschenk für",
        options: ["Geburtstag"],
      },
    ],
  },
  // {
  //   menuName: "Parfum",
  //   subMenu: "NEU",
  //   filters: [
  //     {
  //       filterName: "Color",
  //       options: ["Blue", "Green"],
  //     },
  //   ],
  // },
  // {
  //   menuName: "Parfum",
  //   subMenu: "Nachhaltigkeit",
  //   filters: [
  //     {
  //       filterName: "Color",
  //       options: ["Blue", "Green"],
  //     },
  //   ],
  // },
];

test.describe("TechVallunar Assessment", async () => {
  test("Playwright Assessment", async ({ page }) => {
    const homePage: HomePage = new HomePage(page);

    await test.step("Navigate to the target site", async () => {
      await page.goto("https://www.douglas.de/de");
      await expect(page).toHaveTitle("Online-Parfümerie ✔️ Parfum & Kosmetik kaufen | DOUGLAS");
    });

    await test.step("Handle cookie consent", async () => {
      await homePage.acceptCookiesPrompt();
    });

    testData.forEach(async ({ menuName, subMenu, filters }) => {
      await test.step(`Open ${menuName} menu`, async () => {
        await homePage.openNavMenu(menuName, subMenu);
      });

      const totalOptions = filters.reduce(
        (acc, { options }) => acc + options.length,
        0,
      );

      filters.forEach(async ({ filterName, options }) => {
        await test.step(`Select ${filterName} filter`, async () => {
          await homePage.selectFilterDialog(filterName, options);
        });
      });

      expect(await homePage.getSelectedFilters()).toBe(totalOptions);
      expect(
        await (await homePage.getProductItem()).getProductCount(),
      ).toBeGreaterThanOrEqual(1);
      expect(
        await (await homePage.getProductItem()).getProductName(),
      ).not.toBeEmpty();
    });
  });
});