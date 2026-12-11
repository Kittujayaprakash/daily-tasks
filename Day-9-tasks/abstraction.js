"use strict";
class UPIpaymentprocess {
    UPI(totalprice) {
        console.log("UPI payment process");
    }
}
class netbankingprocess extends UPIpaymentprocess {
    netbankingprocess(totalprice) {
        console.log("netbanking payment process");
    }
}
class cardpaymentprocess extends netbankingprocess {
    cardpaymentprocess(totalprice) {
        console.log("Card payment process");
    }
}
class paymentprocess extends cardpaymentprocess {
    netbanking(totalprice) {
        console.log("netbanking payment process");
    }
    cardpayment(totalprice) {
        console.log("Card payment process");
    }
}
let p3 = new paymentprocess();
p3.UPI(1000);
p3.netbanking(2000);
p3.cardpayment(3000);
