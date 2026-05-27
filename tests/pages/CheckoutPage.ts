import { Page, Locator } from "@playwright/test";
import { faker } from "@faker-js/faker";
export class CheckoutPage {
  //declarar os seletores
  readonly firstNome: Locator;
  readonly lastNome: Locator;
  readonly postalCode: Locator;
  readonly continueBtn: Locator;
  readonly errorMessage: Locator;
  readonly overviewTitle: Locator;
  readonly cartQty: Locator;
  readonly paymentInformation: Locator;
  readonly cancelBtn: Locator;
  readonly finishBtn: Locator;
  readonly orderComplete: Locator;
  readonly thanksMessage: Locator;
  readonly backHome: Locator;
  //constructor
  constructor(private page: Page) {
    this.firstNome = page.locator("#first-name");
    this.lastNome = page.locator("#last-name");
    this.postalCode = page.locator("#postal-code");
    this.continueBtn = page.locator("#continue");
    this.errorMessage = page.locator('[data-test="error"]');
    this.overviewTitle = page.locator('[data-test="title"]');
    this.cartQty = page.locator('[data-test="cart-quantity-label"]');
    this.paymentInformation = page.locator('[data-test="payment-info-label"]');
    this.cancelBtn = page.locator("#cancel");
    this.finishBtn = page.locator("#finish");
    this.orderComplete = page.locator('[data-test="title"]');
    this.thanksMessage = page.locator('[data-test="complete-header"]');
    this.backHome = page.locator("#back-to-products");
  }
  //funções
  //assertions
  async pageTitle() {
    return this.overviewTitle;
  }
  async allFieldsBlank() {
    await this.continueBtn.click();
    return this.errorMessage;
  }
  async cancelOne() {
    await this.cancelBtn.click();
  }
  //preencher campos e finalizar ordem
  async fillAllFields() {
    await this.firstNome.fill(faker.person.firstName());
    await this.lastNome.fill(faker.person.lastName());
    await this.postalCode.fill(faker.string.numeric(6));
    await this.continueBtn.click();
    return this.overviewTitle;
  }
  async qty() {
    return this.cartQty;
  }
  async payment() {
    return this.paymentInformation;
  }
  async cancelbtn() {
    return this.cancelBtn;
  }
  async finishbtn() {
    return this.finishBtn;
  }
  async finishOrder() {
    await this.finishBtn.click();
    return this.orderComplete;
  }
  async thanksTitle() {
    return this.thanksMessage;
  }
  async backhomeBtn() {
    return this.backHome;
  }
  //clicar nos botoes cancelar e voltar
  async clickCancel() {
    await this.cancelBtn.click();
  }
  async clickBackHome() {
    await this.firstNome.fill(faker.person.firstName());
    await this.lastNome.fill(faker.person.lastName());
    await this.postalCode.fill(faker.string.numeric(6));
    await this.continueBtn.click();
    await this.finishBtn.click();
    await this.backHome.click();
  }
}
