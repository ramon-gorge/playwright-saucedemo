import { test, expect } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import { ProductPage } from "../pages/ProductPage";
import { CartPage } from "../pages/CartPage";

let loginPage: LoginPage;
let productPage: ProductPage;
let cartPage: CartPage;
test.beforeEach(async ({ page }) => {
  loginPage = new LoginPage(page);
  productPage = new ProductPage(page);
  cartPage = new CartPage(page);
  await loginPage.acessarPagina();
  await loginPage.loginDefaultUser();
  await expect(page).toHaveURL(/\/inventory.html/);
  await page.waitForLoadState("networkidle");
});

test.describe("Testes do carrinho de compra", () => {
  test("Adcionar produtos no carrinho", async ({ page }) => {
    const addProd = await cartPage.addProduct();
    await expect(addProd).toHaveText("3");
    //valida que o botão do primeiro item mudou para remove
    const removeFirst = await cartPage.removefirstItem();
    await expect(removeFirst).toBeVisible();
    //valida que o botão do segundo item mudou para remove
    const removeSecond = await cartPage.removesecondItem();
    await expect(removeSecond).toBeVisible();
    //valida que o botão do terceiro item mudou para remove
    const removeThird = await cartPage.removethirdItem();
    await expect(removeThird).toBeVisible();
  });

  test("Ir para pagina de checkout", async ({ page }) => {
    await cartPage.addProduct();
    const checkout = await cartPage.checkoutPage();
    await expect(checkout).toHaveText("Your Cart");
    //valida que o botão do primeiro item mudou para remove
    const removeFirst = await cartPage.removefirstItem();
    await expect(removeFirst).toBeVisible();
    //valida que o botão do segundo item mudou para remove
    const removeSecond = await cartPage.removesecondItem();
    await expect(removeSecond).toBeVisible();
    //valida que o botão do terceiro item mudou para remove
    const removeThird = await cartPage.removethirdItem();
    await expect(removeThird).toBeVisible();
    //validar botão de continuar comprando
    const continueBtn = await cartPage.keepShopping();
    await expect(continueBtn).toBeVisible();
    //validar botão de checkout
    const chkBtn = await cartPage.checkoutButton();
    await expect(chkBtn).toBeVisible();
  });

  test("Remover primeiro item do carrinho", async ({page}) => {
    await cartPage.addProduct();
    await cartPage.checkoutPage();
    const removeItem = await cartPage.removeItem();
    await expect(removeItem).toHaveText('2')
  });

  test("Clicar em continuar comprando e add novo item", async ({page}) => {
    await cartPage.addProduct();
    await cartPage.checkoutPage();
    const addNew = await cartPage.keepBuyning();
    await expect(addNew).toHaveText('4');
    const newProdLine = await cartPage.addnewProd();
    await expect(newProdLine).toBeVisible();
  });
});
