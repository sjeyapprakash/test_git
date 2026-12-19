import test from "@playwright/test";
import { upay, UPI } from "./abstraction";

test('implment abstration', async()=>{
    const obj = new upay();
    console.log(obj.pay);
    console.log(obj.upi1);
    

})
