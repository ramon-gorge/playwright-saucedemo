import { Page, Locator } from "@playwright/test";
export class ProductPage {
  // Declaração dos seletores
  readonly productname: Locator;
  readonly productprice: Locator;
  readonly applogo: Locator;
  readonly filterbutton: Locator;
  readonly sidemenu: Locator;
  readonly menuWrap: Locator;
  readonly firstmenuItem: Locator;

  //Inicialização dos seletores
  constructor(private page: Page) {
    this.productname = page
      .locator('[data-test="inventory-item-name"]')
      .first();
    this.productprice = page
      .locator('[data-test="inventory-item-price"]')
      .first();
    this.applogo = page.locator(".app_logo");
    this.filterbutton = page.locator('[data-test="product-sort-container"]');
    this.sidemenu = page.locator('#react-burger-menu-btn');
    this.menuWrap = page.locator('.bm-menu-wrap');
    this.firstmenuItem = page.locator('.bm-item').first();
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

  async filterProducts() {
    this.filterbutton.selectOption('hilo');
  }

  async openSideMenu() {
    this.sidemenu.click({ force: true });
    await this.firstmenuItem.waitFor({ state: 'visible' });
    return this.firstmenuItem
  }
}
