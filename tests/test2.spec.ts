import { test } from '@playwright/test';

test.describe('Add items to cart', async () => {

test('Navigate to material product page', async ({ page }) => {
 await page.goto("https://material.playwrightvn.com/");
 await page.click("//a[contains(text(),'Product page')]");

 await page.dblclick("//button[@data-product-id='1']");
 await page.click("//button[@data-product-id='2']");
 await page.dblclick("//button[@data-product-id='2']");
 await page.click("//button[@data-product-id='3']");

});

// test('Add 2 items 1 to cart', async ({ page }) => {
//  await page.dblclick("//button[@data-product-id='1']");
// });
// test('Add 3 items 2 to cart', async ({ page }) => {
//     await page.click("//button[@data-product-id='2']");
//     await page.dblclick("//button[@data-product-id='2']");
// });
// test('Add 1 item 3 to cart', async ({page}) => {
//     await page.click("//button[@data-product-id='3']");
// });

});