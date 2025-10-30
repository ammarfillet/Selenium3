import { By, until } from "selenium-webdriver";
import assert from "assert";

export default class InventoryPage {
  constructor(driver) {
    this.driver = driver;
    this.sortDropdown = By.className("product_sort_container");
    this.productNames = By.className("inventory_item_name");
  }

  async isAtInventoryPage() {
    const url = await this.driver.getCurrentUrl();
    assert(url.includes("inventory.html"), "Not on inventory page!");
    console.log("✓ On inventory page");
  }

  async sortZA() {
    console.log("→ Selecting Z-A sort option...");
    await this.driver.findElement(this.sortDropdown).click();
    await this.driver.sleep(500);
    const optionZA = await this.driver.findElement(
      By.css("select.product_sort_container option[value='za']")
    );
    await optionZA.click();
    await this.driver.sleep(2000);
  }

  async verifySortZA() {
    const elements = await this.driver.findElements(this.productNames);
    const actualNames = [];
    for (let el of elements) {
      actualNames.push(await el.getText());
    }
    const expectedNames = [...actualNames].sort().reverse();
    console.log("Actual order:", actualNames);
    console.log("Expected Z-A:", expectedNames);
    assert.deepStrictEqual(
      actualNames,
      expectedNames,
      "Produk tidak diurutkan Z-A dengan benar"
    );
    console.log("✓ Products sorted correctly (Z-A)");
  }
}
