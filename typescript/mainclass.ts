class mainclass {
    atmpin:any=null;
    constructor(atmpin:any){
        this.atmpin=atmpin;
    }
    public static test(name:string,age:number):void{
        console.log(name);
        console.log(age);
    }
}
new mainclass(1234);
mainclass.test("teja",25);