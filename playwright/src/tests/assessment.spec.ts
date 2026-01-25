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
  testData.forEach(async ({ menuName, subMenu, filters }) => {
    test(`Playwright Assessment for ${menuName} menu`, async ({ page }) => {
      const homePage: HomePage = new HomePage(page);

      await page.goto("");
      await expect(page).toHaveTitle("Online-Parfümerie ✔️ Parfum & Kosmetik kaufen | DOUGLAS");

      await homePage.acceptCookiesPrompt();
      await homePage.openNavMenu(menuName, subMenu);

      await Promise.all(filters.map(async ({ filterName, options }) => {
        await homePage.selectFilterDialog(filterName, options);
      }));

      const totalOptions = filters.reduce(
        (acc, { options }) => acc + options.length,
        0,
      );

      expect((await homePage.getSelectedFilters()).length).toBe(totalOptions);
      expect(
        await (await homePage.getProductItem()).getProductCount(),
      ).toBeGreaterThanOrEqual(1);
      expect(
        await (await homePage.getProductItem()).getProductName(),
      ).not.toBeEmpty();
    });
  });
});