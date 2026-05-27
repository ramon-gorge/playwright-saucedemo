import { test, expect } from "@playwright/test";
import { LoginPage, CartPage, CheckoutPage } from "../pages";

let loginPage: LoginPage;
let cartPage: CartPage;
let checkoutPage: CheckoutPage;
test.beforeEach(async ({ page }) => {
  loginPage = new LoginPage(page);
  cartPage = new CartPage(page);
  checkoutPage = new CheckoutPage(page);
  await loginPage.acessarPagina();
  await loginPage.loginDefaultUser();
  await cartPage.addProduct();
  await cartPage.clickCheckout();
});

test.describe("Testes da Pagina de Checkout", () => {
  test("Validar campos em branco", async () => {
    //assertion no titulo da pagina
    const title = await checkoutPage.pageTitle();
    await expect(title).toHaveText("Checkout: Your Information");
    //deixa campos em branco e clica em continue
    const blank = await checkoutPage.allFieldsBlank();
    await expect(blank).toHaveText("Error: First Name is required");
  });

  test("Clicar em cancelar sem preencher nada", async ({ page }) => {
    await checkoutPage.cancelOne();
    await expect(page).toHaveURL(/\/cart.html/);
  });

  test("Finalizar pedido com sucesso", async () => {
    //Preenche os campos e clica em continue
    const fillAll = await checkoutPage.fillAllFields();
    await expect(fillAll).toHaveText("Checkout: Overview");
    //Valida o payment information
    const payment = await checkoutPage.payment();
    await expect(payment).toHaveText("Payment Information:");
    //Valida que o botão cancel esta visivel
    const cancelBtn = await checkoutPage.cancelbtn();
    await expect(cancelBtn).toBeVisible();
    //Valida que o botão finish esta visivel
    const finishBtn = await checkoutPage.finishbtn();
    await expect(finishBtn).toBeVisible();
    //Clica em finish
    const finish = await checkoutPage.finishOrder();
    await expect(finish).toHaveText("Checkout: Complete!");
    //Valida a mensagem
    const thanks = await checkoutPage.thanksTitle();
    await expect(thanks).toHaveText("Thank you for your order!");
    //valida que o botão backhome esta visivel
    const backbtn = await checkoutPage.backhomeBtn();
    await expect(backbtn).toBeVisible();
  });

  test("Clicar em cancelar na pagina de Checkout Overview", async ({
    page,
  }) => {
    await checkoutPage.fillAllFields();
    await checkoutPage.clickCancel();
    await expect(page).toHaveURL(/\/inventory.html/);
    const contItems = await cartPage.countBadge();
    await expect(contItems).toHaveText("3");
  });

  test("Finalizar compras e clicar em Back to Home", async ({ page }) => {
    await checkoutPage.clickBackHome();
    await expect(page).toHaveURL(/\/inventory.html/);
  });
});
