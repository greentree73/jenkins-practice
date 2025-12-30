import { test, expect } from "@playwright/test";

test.describe("", () => {
    
//create before each to navigate to https://practice.cydeo.com/
  test.beforeEach(async ({ page }) => {
    await page.goto("https://practice.cydeo.com/");
    await page.waitForTimeout(3000);
    await expect(page).toHaveTitle("Practice");
    expect(await page.title()).toBe("Practice");
    });

    test("verify checkboxes are checked", async ({ page }) => {
        await page.getByText("Checkboxes").click();
        let firstCheckBox1 = page.locator("#box1");
        let secondCheckBox2 = page.locator("#box2");
        await firstCheckBox1.check();
        await secondCheckBox2.check();
        await expect(firstCheckBox1).toBeChecked();
        await expect(secondCheckBox2).toBeChecked();
        
        expect(await firstCheckBox1.isChecked()).toBeTruthy();
        expect(await secondCheckBox2.isChecked()).toBeTruthy();
});
    
    test("verify checkboxes are unchecked", async ({ page }) => {
        await page.getByText("Checkboxes").click();
        let firstCheckBox1 = page.locator("#box1");
        let secondCheckBox2 = page.locator("#box2");
        
        await firstCheckBox1.uncheck();
        await secondCheckBox2.uncheck();
        await expect(firstCheckBox1).not.toBeChecked();
        await expect(secondCheckBox2).not.toBeChecked();
        
        expect(await firstCheckBox1.isChecked()).toBeFalsy();
        expect(await secondCheckBox2.isChecked()).toBeFalsy();
    });

    test("verify text of the element", async ({ page }) => {
        let headerElement = page.locator("//span[@class='h1y']");
        
        //strict equal comparison of the string
        expect(await headerElement.innerText()).toBe("Test Automation Practice");
        
        //not strict equal comparison of the string
        expect(await headerElement.innerText()).toEqual("Test Automation Practice");

        await expect(headerElement).toHaveText("Test Automation Practice");
    });
});
