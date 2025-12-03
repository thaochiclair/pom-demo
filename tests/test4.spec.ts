import { test } from '@playwright/test';

test('Add 10 personal notes', async ({ page }) => {
    const notes = [
        { title: "Title1", content: "Content1" },
        { title: "Title2", content: "Content2" },
        { title: "Title3", content: "Content3" },
        { title: "Title4", content: "Content4" },
        { title: "Title5", content: "Content5" },
        { title: "Title6", content: "Content6" },
        { title: "Title7", content: "Content7" },
        { title: "Title8", content: "Content8" },
        { title: "Title9", content: "Content9" },
        { title: "Title10", content: "Content10" },
    ]
    //Đi tới trang Personal notes 
    await test.step('Navigate to Personal notes page', async () => {
        await page.goto("https://material.playwrightvn.com");
        await page.click("//a[contains(text(),'Personal notes')]");
    });
    //Thêm tile và content 
    for (const note of notes) {
        await page.locator("//input[@id='note-title']").fill(note.title);
        await page.locator("//textarea[@id='note-content']").fill(note.content);
        await page.click("//button[@id='add-note']");
    }
    //Search titile và content
    await page.locator("//input[@id='search']").fill("Title");

})