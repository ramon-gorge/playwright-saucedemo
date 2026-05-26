import { Page, Locator } from "@playwright/test";
export class ProductPage {
  // Declaração dos seletores
  readonly productName: Locator;
  readonly productPrice: Locator;
  readonly appLogo: Locator;
  readonly filterButton: Locator;
  readonly sideMenu: Locator;
  readonly menuWrap: Locator;
  readonly firstMenuItem: Locator;

  //Inicialização dos seletores
  constructor(private page: Page) {
    this.productName = page
      .locator('[data-test="inventory-item-name"]')
      .first();
    this.productPrice = page
      .locator('[data-test="inventory-item-price"]')
      .first();
    this.appLogo = page.locator(".app_logo");
    this.filterButton = page.locator('[data-test="product-sort-container"]');
    this.sideMenu = page.locator("#react-burger-menu-btn");
    this.menuWrap = page.locator(".bm-menu-wrap");
    this.firstMenuItem = page.locator(".bm-item").first();
  }

  async pageTitle() {
    return this.appLogo;
  }

  async firstProduct() {
    return this.productName;
  }

  async firstPrice() {
    return this.productPrice;
  }

  async filterProducts() {
    this.filterButton.selectOption("hilo");
  }

  async openSideMenu() {
    this.sideMenu.click({ force: true });
    await this.firstMenuItem.waitFor({ state: "visible" });
    return this.firstMenuItem;
  }
}
