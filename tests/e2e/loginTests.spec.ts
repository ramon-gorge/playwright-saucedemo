import { test, expect } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";

let loginPage: LoginPage;
test.beforeEach(async ({ page }) => {
  loginPage = new LoginPage(page);
  await loginPage.acessarPagina();
});

test.describe("Testes de Login", () => {
  test("Logar com sucesso", async ({ page }) => {
    await loginPage.loginDefaultUser();
    await expect(page).toHaveURL(/\/inventory.html/);
  });

  test("Usuario bloqueado", async ({ page }) => {
    const erroElemento = await loginPage.loginBlockedUser();
    await expect(erroElemento).toHaveText(
      "Epic sadface: Sorry, this user has been locked out.",
    );
  });

  test("Usuario em branco", async ({ page }) => {
    const usuarioFaltando = await loginPage.blankUser();
    await expect(usuarioFaltando).toHaveText(
      "Epic sadface: Username is required",
    );
  });

  test("Usuario inválido", async ({ page }) => {
    const usuarioInvalido = await loginPage.loginInvalidUser();
    await expect(usuarioInvalido).toHaveText(
      "Epic sadface: Username and password do not match any user in this service",
    );
  });
});
