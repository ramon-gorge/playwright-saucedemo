import { test, expect } from "@playwright/test";
import { LoginPage, CartPage } from "../pages";

let loginPage: LoginPage;
let cartPage: CartPage;
test.beforeEach(async ({ page }) => {
  loginPage = new LoginPage(page);
  cartPage = new CartPage(page);
  await loginPage.acessarPagina();
  await loginPage.loginDefaultUser();
  await expect(page).toHaveURL(/\/inventory.html/);
  await page.waitForLoadState("networkidle");
});

test.describe("Testes do carrinho de compra", () => {
  test("Adcionar produtos no carrinho", async () => {
    await cartPage.addProduct();
    await expect(cartPage.iconBadge).toHaveText("3");
    await expect(cartPage.removeFirstItem).toBeVisible();
    await expect(cartPage.removeSecondItem).toBeVisible();
    await expect(cartPage.removeThirdItem).toBeVisible();
  });

  test("Ir para pagina de checkout", async () => {
    await cartPage.addProduct();
    await cartPage.checkoutPage();
    await expect(cartPage.cartTitle).toHaveText("Your Cart");
    await expect(cartPage.removeFirstItem).toBeVisible();
    await expect(cartPage.removeSecondItem).toBeVisible();
    await expect(cartPage.removeThirdItem).toBeVisible();
    await expect(cartPage.continueShopping).toBeVisible();
    await expect(cartPage.checkoutBtn).toBeVisible();
  });

  test("Remover primeiro item do carrinho", async () => {
    await cartPage.addProduct();
    await cartPage.checkoutPage();
    await cartPage.removeItem();
    await expect(cartPage.cartIcon).toHaveText('2')
  });

  test("Clicar em continuar comprando e add novo item", async () => {
    await cartPage.addProduct();
    await cartPage.checkoutPage();
    await cartPage.keepBuyning();
    await expect(cartPage.iconBadge).toHaveText('4');
    await expect(cartPage.removeFourthItem).toBeVisible();
  });
});
