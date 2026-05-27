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
    await expect(checkoutPage.overviewTitle).toHaveText("Checkout: Your Information");
    await checkoutPage.allFieldsBlank();
    await expect(checkoutPage.errorMessage).toHaveText("Error: First Name is required");
  });

  test("Clicar em cancelar sem preencher nada", async ({ page }) => {
    await checkoutPage.cancelOne();
    await expect(page).toHaveURL(/\/cart.html/);
  });

  test("Finalizar pedido com sucesso", async () => {
    //Preenche os campos e clica em continue
    await checkoutPage.fillAllFields();
    await expect(checkoutPage.overviewTitle).toHaveText("Checkout: Overview");
    await expect(checkoutPage.paymentInformation).toHaveText("Payment Information:");
    await expect(checkoutPage.cancelBtn).toBeVisible();
    await expect(checkoutPage.finishBtn).toBeVisible();
    await checkoutPage.finishOrder();
    await expect(checkoutPage.orderComplete).toHaveText("Checkout: Complete!");
    await expect(checkoutPage.thanksMessage).toHaveText("Thank you for your order!");
    await expect(checkoutPage.backHome).toBeVisible();
  });

  test("Clicar em cancelar na pagina de Checkout Overview", async ({ page }) => {
    await checkoutPage.fillAllFields();
    await checkoutPage.clickCancel();
    await expect(page).toHaveURL(/\/inventory.html/);
    await expect(cartPage.iconBadge).toHaveText("3");
  });

  test("Finalizar compras e clicar em Back to Home", async ({ page }) => {
    await checkoutPage.fillAllFields();
    await checkoutPage.finishOrder();
    await checkoutPage.clickBackHome();
    await expect(page).toHaveURL(/\/inventory.html/);
  });
});
