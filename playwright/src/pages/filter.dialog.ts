import { expect, type Locator, type Page } from "@playwright/test";

export class FilterDialog {
  readonly page: Page;
  readonly filterDialog: Locator;

  constructor(page: Page) {
    this.page = page;
    this.filterDialog = this.page.locator('css=div[role="dialog"][aria-modal="true"]');
  }

  async selectFilters(options: string[]) {
    options.forEach(async (option) => {
      const optionsLocators = this.filterDialog.getByRole('checkbox', { name: option });
      await expect(optionsLocators, {
        message: "Options checkboxes are not visible",
      }).toBeVisible();
      await optionsLocators.click();
    })
    const applyButton = this.filterDialog.locator('css=button[type="button"]');
    await expect(applyButton, {
      message: "Apply button is not visible",
    }).toBeVisible();
    await applyButton.click();
  }
}
