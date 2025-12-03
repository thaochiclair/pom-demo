import {test} from 'playwright/test';

test ('Navigate to material', async ({page}) => {
    await page.goto ('https://material.playwrightvn.com/018-mouse.html');

    //Single click
    await page.locator("//div[@id='clickArea']").click();
        
    // Double click
    await page.locator("//div[@id='clickArea']").dblclick();

    //Right click
    await page.locator("//div[@id='clickArea']").click ({
        button: 'right',
    })

    //Nhấn phím Shift và click
    await page.locator("//div[@id='clickArea']").click({
        modifiers: ['Shift'],
    })

    //Hover
    await page.locator("//div[@id='clickArea']").hover();


        })

        // test ('Rate us', async ({ page }) => {
        //     await page.goto('https://material.playwrightvn.com/01-xpath-register-page.html');

        //     //Rate us
        //     await page.locator("//input[@id='rating']/span[5]").click();
    
        // })