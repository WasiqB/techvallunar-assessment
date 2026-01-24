import type { Locator, Page } from "@playwright/test";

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
      await optionsLocators.click();
    })
    const applyButton = this.filterDialog.locator('css=button[type="button"]');
    await applyButton.click();
  }
}
