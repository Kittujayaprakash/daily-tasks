
abstract class person {

    name?: string;
    age?: number;
    email?: string;

    constructor(name: string, age: number, email: string) {
        this.name = name;
        this.age = age;
        this.email = email;
    }

    abstract displaydetails(): void;
}

// First child class
class employee extends person {

    constructor(name: string, age: number, email: string) {
        super(name, age, email);
    }

    displaydetails(): void {
        console.log("Employee Details");
        console.log("Name:", this.name);
        console.log("Age:", this.age);
        console.log("Email:", this.email);
    }

    study(): void {
        console.log(`${this.name} is studying.`);
    }

    writeexam(): void {
        console.log(`${this.name} is writing exam.`);
    }
}


class staff extends person {

    constructor(name: string, age: number, email: string) {
        super(name, age, email);
    }

    displaydetails(): void {
        console.log("Staff Details");
        console.log("Name:", this.name);
        console.log("Age:", this.age);
        console.log("Email:", this.email);
    }

    teach(): void {
        console.log(`${this.name} is teaching.`);
    }

    evaluate(): void {
        console.log(`${this.name} is evaluating.`);
    }
}


class principle extends person {

    constructor(name: string, age: number, email: string) {
        super(name, age, email);
    }

    displaydetails(): void {
        console.log("Principal Details");
        console.log("Name:", this.name);
        console.log("Age:", this.age);
        console.log("Email:", this.email);
    }

    managecollege(): void {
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
