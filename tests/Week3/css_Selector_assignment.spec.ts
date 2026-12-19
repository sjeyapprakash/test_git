import test from '@playwright/test';

test('login', async({page}) =>{
    await page.goto("https://login.salesforce.com");
    await page.locator('#username').fill('yuvarani.sekar@testleaf.com');
    await page.locator('#Login').click();
    await page.locator('#password').fill('#password');
    await page.locator('#Login').click();
    page.waitForLoadState('domcontentloaded');
    await page.locator('#label >a').click();
    page.waitForLoadState('domcontentloaded');
    let pagename = await page.title();
    console.log(pagename);

})