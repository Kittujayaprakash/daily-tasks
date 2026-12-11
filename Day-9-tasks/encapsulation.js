"use strict";
class accountdetails {
    atmpin;
    cardnumber;
    ccv;
    constructor(cardnumber, ccv, atmpin) {
        this.cardnumber = cardnumber;
        this.ccv = ccv;
        this.atmpin = atmpin;
    }
    setatmpin(atmpin) {
        this.atmpin = atmpin;
    }
    getcarddetails() {
        return {
            "cardno": this.cardnumber,
            "ccv": this.ccv,
            "atmpin": this.atmpin
        };
    }
}
let card1 = new accountdetails(1234567890123456, 123, 1234);
console.log(card1.getcarddetails());
