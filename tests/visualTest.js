import { Builder } from "selenium-webdriver";
import fs from "fs";

describe("Visual Testing - Saucedemo", function () {
  let driver;

  before(async function () {
    driver = await new Builder().forBrowser("chrome").build();
    await driver.manage().window().maximize();
  });

  after(async function () {
    await driver.quit();
  });

  it("Take screenshot of inventory page", async function () {
    await driver.get("https://www.saucedemo.com/");
    await driver.findElement({ id: "user-name" }).sendKeys("standard_user");
    await driver.findElement({ id: "password" }).sendKeys("secret_sauce");
    await driver.findElement({ id: "login-button" }).click();
    await driver.sleep(2000);

    const screenshot = await driver.takeScreenshot();
    if (!fs.existsSync("./tests/screenshots")) {
      fs.mkdirSync("./tests/screenshots", { recursive: true });
    }
    fs.writeFileSync("./tests/screenshots/inventoryPage.png", screenshot, "base64");

    console.log("✓ Screenshot saved: tests/screenshots/inventoryPage.png");
  });
});
