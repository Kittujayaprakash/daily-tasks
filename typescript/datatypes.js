"use strict";
let myname = "kittu";
console.log(myname);
let age = 20;
console.log(age);
let productDetails = {
    productname: "laptop",
    price: 10,
    brand: "hp",
    ratings: 4.5,
    description: ""
};
console.log(typeof productDetails);
console.log(productDetails);
let array = [10, 20, 30, 40];
console.log(array);
const arr1 = [10, "hello", null];
let salary;
salary = 20;
salary = true;
console.log(salary);
let address;
address = "gudivada";
address = 50;
console.log(address);
//null
let a = null;
let b = undefined;
console.log(a);
console.log(b);
//classtype
class display {
    static getdetails() {
        return [10, 20, 30, 40];
    }
}
console.log(display.getdetails());
let stdDetails = { stdname: "teja",
    fees: 2000,
    course: "angular",
    isActive: true };
class whatsappreleaseversion {
    sendmessage() { }
    voicecall() {
        return "voicecall doing";
    }
}
let v1 = new whatsappreleaseversion();
v1.sendmessage();
console.log(v1.voicecall());
let emp1;
//union type
let skills;
skills = ["html", "css", "javascript"];
console.log(skills);
skills = "html";
console.log(skills);
let employeeDetails;
employeeDetails = {
    name: "kittu",
    companyname: "xyz",
    email: "kittu@example.com",
    address: "gudivada"
};
console.log(employeeDetails);
