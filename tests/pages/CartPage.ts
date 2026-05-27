import { Page, Locator } from "@playwright/test";

export class CartPage {
  //declarar os seletores
  readonly firstProduct: Locator;
  readonly secondProduct: Locator;
  readonly thirdProduct: Locator;
  readonly fourthProduct: Locator;
  readonly cartIcon: Locator;
  readonly iconBadge: Locator;
  readonly cartTitle: Locator;
  readonly continueShopping: Locator;
  readonly checkoutBtn: Locator;
  readonly removeFirstItem: Locator;
  readonly removeSecondItem: Locator;
  readonly removeThirdItem: Locator;
  readonly removeFourthItem: Locator;

  //constructor
  constructor(private page: Page) {
    this.firstProduct = page.locator(
      '[data-test="add-to-cart-sauce-labs-backpack"]',
    );
    this.secondProduct = page.locator(
      '[data-test="add-to-cart-sauce-labs-bike-light"]',
    );
    this.thirdProduct = page.locator(
      '[data-test="add-to-cart-sauce-labs-bolt-t-shirt"]',
    );
    this.cartIcon = page.locator('[data-test="shopping-cart-link"]');
    this.iconBadge = page.locator('[data-test="shopping-cart-badge"]');
    this.cartTitle = page.locator('[data-test="title"]');
    this.continueShopping = page.locator('[data-test="continue-shopping"]');
    this.checkoutBtn = page.locator('[data-test="checkout"]');
    this.removeFirstItem = page.locator(
      '[data-test="remove-sauce-labs-backpack"]',
    );
    this.removeSecondItem = page.locator("#remove-sauce-labs-bike-light");
    this.removeThirdItem = page.locator("#remove-sauce-labs-bolt-t-shirt");
    this.fourthProduct = page.locator(
      '[data-test="add-to-cart-sauce-labs-fleece-jacket"]',
    );
    this.removeFourthItem = page.locator("#remove-sauce-labs-fleece-jacket");
  }
  //funções
  //remover primeiro item do carrinho, clicar em continuar comprando e adcionar item 1 no carrinho, finalizar compra
  async addProduct() {
    await this.firstProduct.click();
    await this.secondProduct.click();
    await this.thirdProduct.click();
    return this.iconBadge;
  }
  //adcionando itens no carrinho
  async removefirstItem() {
    return this.removeFirstItem;
  }
  async removesecondItem() {
    return this.removeSecondItem;
  }
  async removethirdItem() {
    return this.removeThirdItem;
  }
  //validação da pagina de checkout
  async checkoutPage() {
    await this.cartIcon.click();
    return this.cartTitle;
  }
  async keepShopping() {
    return this.continueShopping;
  }
  async checkoutButton() {
    return this.checkoutBtn;
  }

  async clickCheckout() {
    await this.cartIcon.click();
    await this.checkoutBtn.click();
  }
  //
  async removeItem() {
    await this.removeFirstItem.click();
    return this.iconBadge;
  }
  //clicar em continuar comprando, add novo item no carrinho, clicar em checkout e validar pagina com novo item
  async keepBuyning() {
    await this.continueShopping.click();
    await this.fourthProduct.click();
    await this.cartIcon.click();
    return this.iconBadge;
  }
  async addnewProd() {
    return this.removeFourthItem;
  }

  async countBadge() {
    return this.iconBadge;
  }
}
