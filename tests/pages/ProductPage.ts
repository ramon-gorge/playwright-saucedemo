import { Page, Locator } from "@playwright/test";
export class ProductPage {
  // Declaração dos seletores
  readonly productname: Locator;
  readonly productprice: Locator;
  readonly applogo: Locator;
  readonly filterbutton: Locator;

  //Inicialização dos seletores
  constructor(private page: Page) {
    this.productname = page
      .locator('[data-test="inventory-item-name"]')
      .first();
    this.productprice = page
      .locator('[data-test="inventory-item-price"]')
      .first();
    this.applogo = page.locator(".app_logo");
    this.filterbutton = page.locator('[data-test="product-sort-container"]')
  }

  async pageTitle() {
    return this.applogo;
  }

  async firstProduct() {
    return this.productname;
  }

  async firstPrice() {
    return this.productprice;
  }
}
