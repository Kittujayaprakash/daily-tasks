interface transaction{
    UPI(totalprice:number):void;
    netbanking(totalprice:number):void;
    cardpayment(totalprice:number):void;
}

abstract class UPIpaymentprocess implements transaction{
    UPI(totalprice:number): void {
        console.log("UPI payment process");
    }
   abstract netbanking(totalprice:number): void;
   abstract cardpayment(totalprice:number): void;
    }
abstract class  netbankingprocess extends UPIpaymentprocess{
        netbankingprocess(totalprice:number): void {
            console.log("netbanking payment process");
            
        }
        abstract cardpayment(totalprice:number): void;
    }
 abstract class cardpaymentprocess extends netbankingprocess{
        cardpaymentprocess(totalprice:number): void {
            console.log("Card payment process");
        }
}
class paymentprocess extends cardpaymentprocess{
    netbanking(totalprice: number): void {
        console.log("netbanking payment process");
    }

    cardpayment(totalprice: number): void {
        console.log("Card payment process");
    }
    }
let p3 =new paymentprocess();
p3.UPI(1000);
p3.netbanking(2000);
p3.cardpayment(3000);
