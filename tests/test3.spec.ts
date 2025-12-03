import { test } from '@playwright/test';

test('Navigate to Todo page', async ({ page }) => {
    await page.goto("https://material.playwrightvn.com/");
    await page.click("//a[contains(text(),'Todo page')]");

    //Thêm 100 todo
    await test.step('Add 100 todo', async () => {
        for (let i = 1; i <= 100; i++) {
            await page.locator("//input[@id='new-task']").fill(`Todo ${i}`);
            await page.click("//button[@id='add-task']");
        };

    });


    //Xoá những todo có số lẻ 
    await test.step('Delete odd todo', async () => {
        page.on('dialog', async dialog => {
            await dialog.accept();
        });

        for (let j = 1; j <= 100; j++) {
            if (j % 2 !== 0) {
                await page.locator(`//button[@id='todo-${j}-delete']`).click();
            }
        };
    });
});