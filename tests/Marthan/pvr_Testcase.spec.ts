import test, { firefox } from '@playwright/test';

test('pvr_ticket', async({page})=>{
    await page.goto("https://www.pvrcinemas.com/");
    await page.locator("(//span[text()='Chennai'])[3]").click();
    await page.locator('.p-button-label p-c').click();
    await page.locator('.dates-inactive').click();
    await page.locator('.time-select').click();

})