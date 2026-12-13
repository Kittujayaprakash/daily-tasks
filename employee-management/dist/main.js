"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const employee_1 = __importDefault(require("./models/employee"));
const department_1 = require("./models/department");
const manager_1 = __importDefault(require("./models/manager"));
const employeeservice_1 = require("./services/employeeservice");
const service = new employeeservice_1.EmployeeService();
const development = new department_1.Department(101, "Development", "Hyderabad");
const testing = new department_1.Department(102, "Testing", "Bangalore");
service.addDepartment(development);
service.addDepartment(testing);
const emp1 = new employee_1.default(1, "Jayaprakash", "jaya@gmail.com", 35000, 101, "9876543210");
const emp2 = new employee_1.default(2, "Rahul", "rahul@gmail.com", 40000, 102);
service.addEmployee(emp1);
service.addEmployee(emp2);
service.assignEmployee(1, 101);
service.assignEmployee(2, 102);
service.displayEmployees();
service.updateSalary(1, 45000);
service.displayEmployees();
service.displayDepartments();
const manager = new manager_1.default(3, "Suresh", "suresh@gmail.com", 60000, 101, 5);
service.displayManager(manager);
const employeeDetails = {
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
    const invalidEmployee = new employee_1.default(0, "", "", 25000, 101);
}
catch (error) {
    if (error instanceof Error) {
        console.log("Validation Error:", error.message);
    }
}
console.log("\n===== APPLICATION COMPLETED =====");
