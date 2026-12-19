import test from '@playwright/test';

test ('fram', async({page}) => {
    await page.goto('https://www.w3schools.com/js/tryit.asp?filename=tryjs_confirm');
    page.on('dialog',async(alert)=>{
    console.log('Dialog Message:', alert.message());
    await alert.accept();
    })
    // const allframes = page.frames();
    await page.frameLocator("#iframeResult").getByText('Try it').click();
    await page.waitForTimeout(6000);

})
