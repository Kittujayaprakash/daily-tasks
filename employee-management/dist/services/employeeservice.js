"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EmployeeService = void 0;
// Employee Service Class
class EmployeeService {
    constructor() {
        // Array of Employee Objects
        this.employees = [];
        this.departments = [];
    }
    // Add Employee
    addEmployee(employee) {
        const existingEmployee = this.employees.find(emp => emp.employeeid === employee.employeeid);
        if (existingEmployee) {
            console.log("Employee ID already exists");
            return;
        }
        this.employees.push(employee);
        console.log("Employee Added Successfully");
    }
    // Update Salary
    updateSalary(employeeId, newSalary) {
        const employee = this.getEmployee(employeeId);
        if (employee) {
            employee.updateSalary(newSalary);
        }
        else {
            console.log("Employee Not Found");
        }
    }
    // Get Employee
    getEmployee(employeeId) {
        return this.employees.find(emp => emp.employeeid === employeeId);
    }
    // Display All Employees
    displayEmployees() {
        console.log("\n===== EMPLOYEE LIST =====");
        this.employees.forEach(employee => {
            console.log(employee.employeeid, employee.employeename, employee.email, employee.salary);
        });
    }
    // Add Department
    addDepartment(department) {
        this.departments.push(department);
        console.log("Department Added Successfully");
    }
    // Assign Employee to Department
    assignEmployee(employeeId, departmentId) {
        const employee = this.getEmployee(employeeId);
        const department = this.departments.find(dept => dept.departmentId === departmentId);
        if (employee && department) {
            if (employee.departmentid !== departmentId) {
                console.log("Employee Department ID does not match");
                return;
            }
            if (department.employees.some(emp => emp.employeeid === employeeId)) {
                console.log("Employee already assigned");
                return;
            }
            department.addEmployee(employee);
        }
        else {
            console.log("Employee or Department Not Found");
        }
    }
    // Display Departments
    displayDepartments() {
        console.log("\n===== DEPARTMENT DETAILS =====");
        this.departments.forEach(department => {
            department.displayDepartment();
        });
    }
    // Display Manager
    displayManager(manager) {
        manager.displayManagerDetails();
    }
    // Demonstrate Interface
    displayEmployeeDetails(details) {
        console.log("\n===== EMPLOYEE INTERFACE DATA =====");
        console.log(details);
    }
}
exports.EmployeeService = EmployeeService;
