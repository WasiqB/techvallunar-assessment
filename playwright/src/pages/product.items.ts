import type { Locator } from "@playwright/test";

export class ProductItem {
  readonly productItem: Locator;

  constructor(container: Locator) {
    this.productItem = container.locator('css=div[data-testid="product-tile"]');
  }

  async getProductCount() {
    return await this.productItem.count();
  }

  async getProductName() {
    return this.productItem.locator('css=div.top-brand');
  }
}