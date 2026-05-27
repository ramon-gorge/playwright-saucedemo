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
    this.productName = page.locator('[data-test="inventory-item-name"]').first();
    this.productPrice = page.locator('[data-test="inventory-item-price"]').first();
    this.appLogo = page.locator(".app_logo");
    this.filterButton = page.locator('[data-test="product-sort-container"]');
    this.sideMenu = page.locator("#react-burger-menu-btn");
    this.menuWrap = page.locator(".bm-menu-wrap");
    this.firstMenuItem = page.locator(".bm-item").first();
  }

  async filterProducts() {
    await this.filterButton.selectOption("hilo");
  }

  async openSideMenu() {
    await this.sideMenu.click({ force: true });
    await this.firstMenuItem.waitFor({ state: "visible" });
  }
}
