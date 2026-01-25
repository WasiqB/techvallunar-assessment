import { expect, type Locator, type Page } from "@playwright/test";
import { FilterDialog } from "./filter.dialog";
import { ProductItem } from "./product.items";

export class HomePage {
  readonly page: Page;
  readonly navMenu: Locator;
  readonly navFlyout: Locator;
  readonly navSubMenu: Locator;
  readonly acceptCookies: Locator;

  constructor(page: Page) {
    this.page = page;
    this.navMenu = this.page.locator('css=nav[aria-label="Hauptnavigation"] li a');
    this.navFlyout = this.page.locator('css=div#Navigation_Flyout');
    this.navSubMenu = this.navFlyout.locator('css=nav ul li a');
    this.acceptCookies = this.page.locator('css=button[data-testid="uc-accept-all-button"]');
  }

  async acceptCookiesPrompt() {
    await this.acceptCookies.click();
    await expect(this.acceptCookies, {
      message: "Cookies prompt is not hidden",
    }).toBeHidden();
  }

  async openNavMenu(menuName: string, subMenu: string) {
    const menuElement = this.navMenu.filter({ hasText: menuName }).first();
    await expect(menuElement, {
      message: `Nav menu ${menuName} is not visible`,
    }).toBeVisible();
    await menuElement.hover();

    const subMenuElement = this.navSubMenu.filter({ hasText: subMenu }).first();
    await expect(subMenuElement, {
      message: `Sub menu ${subMenu} is not visible`,
    }).toBeVisible();
    await subMenuElement.click();
  }

  async selectFilterDialog(filterName: string, options: string[]) {
    const filterButton = this.page.locator('css=div.quick-filter-menu ul li button').filter({ hasText: filterName }).first();
    await filterButton.waitFor({ state: 'visible' });
    await expect(filterButton, {
      message: `Filter button ${filterName} is not visible`,
    }).toBeVisible();
    await filterButton.click();

    const filterDialog = new FilterDialog(this.page);
    await filterDialog.selectFilters(options);
  }

  async getSelectedFilters() {
    const selectedFilters = this.page.locator('css=div.selected-facets button.selected-facets__value');
    return selectedFilters.allTextContents();
  }

  async getProductItem() {
    const productItem = new ProductItem(this.page.locator('css=div[data-testid="grid"]'));
    return productItem;
  }
}