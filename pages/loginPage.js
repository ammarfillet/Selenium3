import { By, until } from "selenium-webdriver";

export default class LoginPage {
  constructor(driver) {
    this.driver = driver;
    this.usernameInput = By.id("user-name");
    this.passwordInput = By.id("password");
    this.loginButton = By.id("login-button");
    this.burgerMenu = By.id("react-burger-menu-btn");
    this.logoutLink = By.id("logout_sidebar_link");
  }

  async open() {
    await this.driver.get("https://www.saucedemo.com/");
  }

  async login(username, password) {
    await this.driver.wait(until.elementLocated(this.usernameInput), 10000);
    await this.driver.findElement(this.usernameInput).clear();
    await this.driver.findElement(this.usernameInput).sendKeys(username);

    await this.driver.findElement(this.passwordInput).clear();
    await this.driver.findElement(this.passwordInput).sendKeys(password);

    await this.driver.findElement(this.loginButton).click();
    await this.driver.wait(until.urlContains("inventory.html"), 15000);
  }

  async logout() {
    try {
      const currentUrl = await this.driver.getCurrentUrl();
      if (currentUrl.includes("inventory.html")) {
        console.log("→ Performing logout...");
        const burger = await this.driver.findElement(this.burgerMenu);
        await this.driver.executeScript("arguments[0].click();", burger);
        await this.driver.sleep(1000);
        const logout = await this.driver.findElement(this.logoutLink);
        await this.driver.executeScript("arguments[0].click();", logout);
        await this.driver.sleep(1000);
        console.log("✓ Logout successful");
      }
    } catch (err) {
      console.warn("⚠ Logout failed:", err.message);
    }
  }
}
