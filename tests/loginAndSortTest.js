import { Builder } from "selenium-webdriver";
import LoginPage from "../pages/loginPage.js";
import InventoryPage from "../pages/inventoryPage.js";

describe("Saucedemo Test (POM)", function () {
  let driver;
  let loginPage;
  let inventoryPage;

  before(async function () {
    driver = await new Builder().forBrowser("chrome").build();
    await driver.manage().setTimeouts({ implicit: 10000 });
    await driver.manage().window().maximize();

    loginPage = new LoginPage(driver);
    inventoryPage = new InventoryPage(driver);
  });

  after(async function () {
    await loginPage.logout();
    await driver.quit();
  });

  it("Login ke Saucedemo", async function () {
    await loginPage.open();
    await loginPage.login("standard_user", "secret_sauce");
    await inventoryPage.isAtInventoryPage();
  });

  it("Sortir produk Z-A", async function () {
    await inventoryPage.sortZA();
    await inventoryPage.verifySortZA();
  });
});
