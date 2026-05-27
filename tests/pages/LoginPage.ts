import { Page, Locator } from "@playwright/test";

export class LoginPage {
  // 1. Declare os tipos dos seletores aqui (username, password, loginButton)
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;

  constructor(private page: Page) {
    // 2. Inicialize os seletores (Dica: use page.locator('[data-test="username"]'))
    this.usernameInput = page.locator('[data-test="username"]');
    this.passwordInput = page.locator('[data-test="password"]');
    this.loginButton = page.locator('[data-test="login-button"]');
  }

  async acessarPagina() {
    // 3. Crie o método de acessar a página e fazer o login
    await this.page.goto("/");
  }

  async loginDefaultUser() {
    //Usuário padrão para os testes: standard_user
    //Senha para todos os usuários: secret_sauce
    await this.usernameInput.fill("standard_user");
    await this.passwordInput.fill("secret_sauce");
    await this.loginButton.click();
  }

  async loginBlockedUser() {
    //Preencher o usuário locked_out_user e a senha secret_sauce.
    await this.usernameInput.fill("locked_out_user");
    await this.passwordInput.fill("secret_sauce");
    await this.loginButton.click();
    return this.page.locator('[data-test="error"]');
  }

  async blankUser() {
    await this.loginButton.click();
    return this.page.locator('[data-test="error"]');
  }

  async loginInvalidUser() {
    await this.usernameInput.fill('teste');
    await this.passwordInput.fill('teste123456');
    await this.loginButton.click();
    return this.page.locator('[data-test="error"]')
  };
}
