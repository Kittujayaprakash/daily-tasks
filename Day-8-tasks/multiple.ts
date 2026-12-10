interface paymentmodel{
    paymentprocess():void;
}
interface statusmodel{
    statusupdate():void;
}
interface voicecallmodel{
    calling():void;
    receiving():void;
}
interface locationsharemodel{
    livelocationshare(x:number,y:number):number[];
    currentlocationshare(x:number,y:number):number[];
}
class StartApplication implements paymentmodel,statusmodel,voicecallmodel,locationsharemodel{
    paymentprocess(): void {
        console.log("payment process logic present here to send and receive payments");
    }

    statusupdate(): void {
        console.log("status update logic present here");
    }

    calling(): void {
        console.log("voice calling logic present here");
    }

    receiving(): void {
        console.log("receiving call logic present here");
    }

    livelocationshare(x: number, y: number): number[] {
        return [x, y];
    }

    currentlocationshare(x: number, y: number): number[] {
        return [x, y];
    }
    run():void{
        this.paymentprocess();
        this.calling();
        this.receiving();
        let currentlocation=this.currentlocationshare(522.12,5467.32);
        console.log("currentlocation:",currentlocation);
        let livelocation=this.livelocationshare(4456.45,6675.78);
        console.log("livelocation:",livelocation);
    }
}
let r1=new StartApplication();
r1.run();