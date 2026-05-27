import { test, expect } from "@playwright/test";
import { LoginPage, ProductPage } from "../pages";

let loginPage: LoginPage;
let productPage: ProductPage;
test.beforeEach(async ({ page }) => {
  loginPage = new LoginPage(page);
  productPage = new ProductPage(page);
  await loginPage.acessarPagina();
  await loginPage.loginDefaultUser();
  await expect(page).toHaveURL(/\/inventory.html/);
  await page.waitForLoadState("networkidle");
});

test.describe("Testes Pagina de Produtos", () => {
  test("Primeiro Produto", async () => {
    await expect(productPage.appLogo).toHaveText("Swag Labs");
    await expect(productPage.productName).toHaveText("Sauce Labs Backpack");
    await expect(productPage.productPrice).toHaveText("$29.99");
  });

  test("Filtrar por preço (Maior para o Menor)", async () => {
    await productPage.filterProducts();
    await expect(productPage.productName).toHaveText(
      "Sauce Labs Fleece Jacket",
    );
    await expect(productPage.productPrice).toHaveText("$49.99");
  });

  test("Abrir menu lateral", async () => {
    await expect(productPage.firstMenuItem).toHaveText("All Items");
  });
});
