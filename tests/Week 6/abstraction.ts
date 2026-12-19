import { payment } from "./interface";

export abstract class UPI implements payment {
    abstract upi1:string;
    pay(amount: number): void {
       console.log('pay ${amount} via UPI');
    }
}

abstract class CreditCard implements payment {
    pay(amount: number): void {
       console.log('pay ${amount} via UPI');
    }
}

abstract class NetBanking implements payment {
    pay(amount: number): void {
       console.log('pay ${amount} via UPI');
    }
}

export class upay extends UPI {
    upi1: string = "gpay";
    pay(amount: number): void {
        
    }
} 



