"use strict";
class person {
    name;
    age;
    email;
    constructor(name, age, email) {
        this.name = name;
        this.age = age;
        this.email = email;
    }
}
// First child class
class employee extends person {
    constructor(name, age, email) {
        super(name, age, email);
    }
    displaydetails() {
        console.log("Employee Details");
        console.log("Name:", this.name);
        console.log("Age:", this.age);
        console.log("Email:", this.email);
    }
    study() {
        console.log(`${this.name} is studying.`);
    }
    writeexam() {
        console.log(`${this.name} is writing exam.`);
    }
}
class staff extends person {
    constructor(name, age, email) {
        super(name, age, email);
    }
    displaydetails() {
        console.log("Staff Details");
        console.log("Name:", this.name);
        console.log("Age:", this.age);
        console.log("Email:", this.email);
    }
    teach() {
        console.log(`${this.name} is teaching.`);
    }
    evaluate() {
        console.log(`${this.name} is evaluating.`);
    }
}
class principle extends person {
    constructor(name, age, email) {
        super(name, age, email);
    }
    displaydetails() {
        console.log("Principal Details");
        console.log("Name:", this.name);
        console.log("Age:", this.age);
        console.log("Email:", this.email);
    }
    managecollege() {
        console.log(`${this.name} is managing the college.`);
    }
}
let newEmployee = new employee("Teja", 25, "sai@gmail.com");
newEmployee.displaydetails();
newEmployee.study();
newEmployee.writeexam();
let newStudent = new employee("Kittu", 22, "rai@123");
newStudent.displaydetails();
newStudent.study();
newStudent.writeexam();
let newStaff = new staff("Suresh", 30, "suresh@123");
newStaff.displaydetails();
newStaff.teach();
newStaff.evaluate();
let newPrincipal = new principle("Raju", 45, "raju@123");
newPrincipal.displaydetails();
newPrincipal.managecollege();
