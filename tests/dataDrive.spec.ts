import test from '@playwright/test';
import doten from "dotenv";

let fileName = process.env.envFileName || "user1" ||"user2"
doten.config({path:`data/${fileName}.env`})

test ('datadriven', async({page})=>{
    await page.goto(process.env.L_URL! as string);
    await page.locator('.slds-input').fill(process.env.L_username as string);
    await page.getByRole('button',{exact:true}).click();

})