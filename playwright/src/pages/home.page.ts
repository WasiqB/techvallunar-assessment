import { expect, type Locator, type Page } from "@playwright/test";
import { FilterDialog } from "./filter.dialog";
import { ProductItem } from "./product.items";

export class HomePage {
  readonly page: Page;
  readonly navMenu: Locator;
  readonly navSubMenu: Locator;
  readonly acceptCookies: Locator;

  constructor(page: Page) {
    this.page = page;
    this.navMenu = this.page.locator('css=header nav li a');
    this.navSubMenu = this.page.locator('css=div[data-tippy-root] nav ul li a');
    this.acceptCookies = this.page.locator('css=button[data-testid="uc-accept-all-button"]');
  }

  async acceptCookiesPrompt() {
    await this.acceptCookies.click();
    await expect(this.acceptCookies, {
      message: "Cookies prompt is not hidden",
    }).toBeHidden();
  }

  async openNavMenu(menuName: string, subMenu: string) {
    const navMenu = this.navMenu.filter({ hasText: menuName });
    await navMenu.hover();

    const navSubMenu = this.navSubMenu.filter({ hasText: subMenu });
    await expect(navSubMenu, {
      message: "Sub menu is not visible",
    }).toBeVisible();
    await navSubMenu.click();
  }

  async selectFilterDialog(filterName: string, options: string[]) {
    const filterButton = this.page.locator('css=div.quick-filter-menu ul li button').filter({ hasText: filterName });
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