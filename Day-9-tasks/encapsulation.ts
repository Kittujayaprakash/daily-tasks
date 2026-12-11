class accountdetails {
     private atmpin: number;
     private cardnumber: number;
     private ccv: number;
    constructor(cardnumber: number, ccv: number, atmpin: number) {
        this.cardnumber = cardnumber;
        this.ccv = ccv;
        this.atmpin = atmpin;
    }
    public setatmpin(atmpin: number) {
        this.atmpin = atmpin;
    }
    public getcarddetails(){
        return {
            "cardno": this.cardnumber,
            "ccv": this.ccv,
            "atmpin": this.atmpin
        }
    }
}
let card1= new accountdetails(1234567890123456, 123, 1234);
console.log(card1.getcarddetails());