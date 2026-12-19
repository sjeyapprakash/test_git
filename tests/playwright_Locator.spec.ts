import test from '@playwright/test';

test ('playwright_locator', async ({page})=> {
    await page.goto('https://leaftaps.com/opentaps/control/main');
    await page.getByLabel('Username',{exact:true}).fill('democsr2');
    await page.getByLabel('Password',{exact:true}).fill('crmsfa');
    await page.getByRole('button',{exact:true}).click();
    await page.getByText('CRM/SFA',{exact:true}).click();
    await page.getByText('Create Lead', {exact:true}).click();

});