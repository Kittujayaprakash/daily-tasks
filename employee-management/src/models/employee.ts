import { logclass } from "../decorators/logclass";
import { logmethod } from "../decorators/logmethod";
import { required,validaterequired } from "../decorators/required";
import { admindashboard, Userdashboard } from "../decorators/rolebasedaccess";
export type employeestatus="active"|"inactive";
export interface employeedetails{
    employeeid:number;
    employeename:string;
    email:string;
    salary:number;
    departmentid?:number;
    phone?:string;
}
@logclass
export default class employee{
    @required 
    employeeid!:number;

    @required
    employeename!:string;

    @required
    email!:string;

    salary:number;
    isActive:boolean;

    status:employeestatus;

    phone?:string;

    departmentid:number;

    constructor(
        employeeid:number,
        employeeName: string,
        email: string,
        salary: number,
        departmentId: number,
        phone?: string
    ){
        this.employeeid = employeeid;
        this.employeename = employeeName;
        this.email = email;
        this.salary = salary;
        this.departmentid = departmentId;
        this.phone = phone;

        this.isActive = true;
        this.status = "active";

        validaterequired(this);

    }
   @logmethod
     displayDetails(): void {

        console.log("Employee ID:", this.employeeid);
        console.log("Employee Name:", this.employeename);
        console.log("Email:", this.email);
        console.log("Salary:", this.salary);
        console.log("Department ID:", this.departmentid);
        console.log("Status:", this.status);
        console.log("Active:", this.isActive);
        console.log("Phone:", this.phone ?? "Not Provided");

    }
   @logmethod
    updateSalary(newSalary: number): void {

        if (newSalary <= 0) {
            throw new Error("Salary must be greater than zero");
        }

        this.salary = newSalary;

        console.log("Salary Updated Successfully");

    }
}



