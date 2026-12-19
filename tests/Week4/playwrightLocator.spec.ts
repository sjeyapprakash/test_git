import test from '@playwright/test';

test ('playwright_locator', async({page})=>{
    //1) 1. Navigate to the URL: http://leaftaps.com/opentaps/control/main 
    await page.goto('http://leaftaps.com/opentaps/control/main');
    await page.waitForLoadState('domcontentloaded');
    //2. Enter the username as Demosalesmanager
    await page.locator("(//input[@type='text'])").fill('Demosalesmanager');
    // 3. Enter the password as crmsfa
    await page.locator("(//input[@type='password'])").fill('crmsfa');
    // 4. Click the Login button
    await page.locator("//input[@class='decorativeSubmit']").click();
    // 5. Click CRM/SFA
    await page.getByText('CRM/SFA').click();
    // 6. Click Leads
    await page.getByText('Leads', {exact:true}).click();
    await page.waitForLoadState('domcontentloaded');
    // 7. Click Create Lead
    await page.getByRole("link", {name:'Create Lead', exact:true}).click();
    // 8. Fill the Company Name
    await page.locator("//input[@id='createLeadForm_companyName']").fill('TestLeaf');
    // 9. Fill the First Name
    await page.locator("//input[@id='createLeadForm_firstName']").fill('TestLeaf');
    // 10. Fill the Last Name
    await page.locator("//input[@id='createLeadForm_lastName']").fill('TestLeaf');
    // 11. Fill the Salutation
    await page.locator("//input[@name='personalTitle']").fill("Hi");
    // 12. Fill the Title
    await page.locator("//input[@name='generalProfTitle']").fill("Mr");
    // 13. Fill the Annual Revenue
    await page.locator("//input[@id='createLeadForm_annualRevenue']").fill("120000");
    // 14. Fill the Department
    await page.locator("//input[@id='createLeadForm_departmentName']").fill("Testing");
    // 15. Fill the Phone Number
    await page.locator("//input[@id='createLeadForm_primaryPhoneNumber']").fill("9791140775");
    await page.waitForLoadState('domcontentloaded');
    // 16. Click Create Lead button
    await page.locator("//input[@name='submitButton']").click();
    
})