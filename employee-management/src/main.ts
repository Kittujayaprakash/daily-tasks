
import Employee, { employeedetails } from "./models/employee";
import { Department } from "./models/department";
import Manager from "./models/manager";
import { EmployeeService } from "./services/employeeservice";


const service = new EmployeeService();


const development = new Department(
    101,
    "Development",
    "Hyderabad"
);

const testing = new Department(
    102,
    "Testing",
    "Bangalore"
);


service.addDepartment(development);
service.addDepartment(testing);


const emp1 = new Employee(
    1,
    "Jayaprakash",
    "jaya@gmail.com",
    35000,
    101,
    "9876543210"
);

const emp2 = new Employee(
    2,
    "Rahul",
    "rahul@gmail.com",
    40000,
    102
);


service.addEmployee(emp1);
service.addEmployee(emp2);


service.assignEmployee(1, 101);
service.assignEmployee(2, 102);


service.displayEmployees();


service.updateSalary(1, 45000);


service.displayEmployees();


service.displayDepartments();


const manager = new Manager(
    3,
    "Suresh",
    "suresh@gmail.com",
    60000,
    101,
    5
);


service.displayManager(manager);


const employeeDetails: employeedetails = {
    employeeid: 4,
    employeename: "Kiran",
    email: "kiran@gmail.com",
    salary: 30000,
    departmentid: 101,
    phone: "9123456780"
};

service.displayEmployeeDetails(employeeDetails);


console.log("\n===== VALIDATION TEST =====");

try {

    const invalidEmployee = new Employee(
        0,
        "",
        "",
        25000,
        101
    );

} catch (error) {

    if (error instanceof Error) {
        console.log("Validation Error:", error.message);
    }

}

console.log("\n===== APPLICATION COMPLETED =====");
