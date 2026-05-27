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
    //valida o titulo da pagina
    const tituloPagina = await productPage.pageTitle();
    await expect(tituloPagina).toHaveText("Swag Labs");

    //valida o nome do primeiro produto
    const primeiroProduto = await productPage.firstProduct();
    await expect(primeiroProduto).toHaveText("Sauce Labs Backpack");

    //valida o preco do primeiro produto
    const primeirPreco = await productPage.firstPrice();
    await expect(primeirPreco).toHaveText("$29.99");
  });

  test("Filtrar por preço (Maior para o Menor)", async () => {
    await productPage.filterProducts();
    const filteredProduct = await productPage.firstProduct();
    await expect(filteredProduct).toHaveText("Sauce Labs Fleece Jacket");
    const filteredPrice = await productPage.firstPrice();
    await expect(filteredPrice).toHaveText("$49.99");
  });

  test("Abrir menu lateral", async () => {
    const sideMenu = await productPage.openSideMenu();
    await expect(sideMenu).toHaveText("All Items");
  });
});
