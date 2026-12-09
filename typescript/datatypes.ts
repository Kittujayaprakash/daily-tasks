let myname="kittu";
console.log(myname);

let age:number=20
console.log(age);

interface ProductTypes{
    productname:string,
    price:number,
    brand:string,
    ratings:number,
    description:string,
}

let productDetails:ProductTypes={
    productname:"laptop",
    price:10,
    brand:"hp",
    ratings:4.5,
    description:""
}
console.log(typeof productDetails);
console.log(productDetails);

let array:Array<number>=[10,20,30,40]
console.log(array);

const arr1:Array<any>=[10,"hello",null]
let salary:any;
salary=20;
salary=true;
console.log(salary);

let address:unknown;
address="gudivada";
address=50;
console.log(address);

//null
let a:null=null;
let b:undefined=undefined
console.log(a);
console.log(b);

//classtype
class display{
    public static getdetails():number[]{
        return[10,20,30,40]
    }
}
console.log(display.getdetails());


let stdDetails:{
    stdname:string,
    fees:number,
    course:string,
    isActive:boolean
}={stdname:"teja",
    fees:2000,
    course:"angular",
    isActive:true}

//
interface whatsapp{
    sendmessage():void;
    voicecall():string;
}

class whatsappreleaseversion implements whatsapp{
    sendmessage():void{}
    voicecall():string{
        return "voicecall doing"
    }
}

let v1:whatsapp=new whatsappreleaseversion();
v1.sendmessage()
console.log(v1.voicecall());

type empdetails={
    empname:string,
    role:string,
    salary:number,
    skills:string[],
    address:{city:string,zipcode:number},
}
let emp1:empdetails;

//union type
let skills:string|string[]|null;
skills=["html","css","javascript"]
console.log(skills);
skills="html"
console.log(skills);

//intersection type
interface personalDetails{
    name:string,
    email:string,
}
interface oficeDetails{
    companyname:string,
    address:string,
}
let employeeDetails:personalDetails&oficeDetails
    employeeDetails={
        name:"kittu",
        companyname:"xyz",
        email:"kittu@example.com",
        address:"gudivada"
    }
console.log(employeeDetails);