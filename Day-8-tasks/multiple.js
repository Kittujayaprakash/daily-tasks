"use strict";
class StartApplication {
    paymentprocess() {
        console.log("payment process logic present here to send and receive payments");
    }
    statusupdate() {
        console.log("status update logic present here");
    }
    calling() {
        console.log("voice calling logic present here");
    }
    receiving() {
        console.log("receiving call logic present here");
    }
    livelocationshare(x, y) {
        return [x, y];
    }
    currentlocationshare(x, y) {
        return [x, y];
    }
    run() {
        this.paymentprocess();
        this.calling();
        this.receiving();
        let currentlocation = this.currentlocationshare(522.12, 5467.32);
        console.log("currentlocation:", currentlocation);
        let livelocation = this.livelocationshare(4456.45, 6675.78);
        console.log("livelocation:", livelocation);
    }
}
let r1 = new StartApplication();
r1.run();
