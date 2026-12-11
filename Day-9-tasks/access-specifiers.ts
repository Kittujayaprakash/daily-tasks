class college{
    private name?:string;
    private location?:string;
    private static c2?:college;
    private static counter:number=0;
    private constructor(name:string,location:string){
        this.name=name;
        this.location=location;
}
    public static createobject(name:string,location:string):college|undefined{
    if(this.counter<1){
        this.c2=new college(name,location);
        this.counter++;
        return this.c2;
        }else{
        console.log("Object already created");
        return undefined;
        }
    }
}
let obj1=college.createobject("VNR","Hyderabad");
console.log(obj1);
let obj2=college.createobject("VNR","Hyderabad");
console.log(obj2);


namespace citydetails{
    export class city{
    protected name?:string;
    protected state?:string;
    protected constructor(name:string,state:string){
        this.name=name;
        this.state=state;
    }
    protected displaycity(){
        console.log(this.name);
        console.log(this.state);
    }
}
}

