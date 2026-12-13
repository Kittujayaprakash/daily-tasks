"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Department = void 0;
class Department {
    constructor(departmentId, departmentName, location) {
        this.departmentId = departmentId;
        this.departmentName = departmentName;
        this.employees = [];
        this.departmentInfo = {
            location: location,
            totalEmployees: 0
        };
    }
    addEmployee(employee) {
        this.employees.push(employee);
        this.departmentInfo.totalEmployees =
            this.employees.length;
        console.log(employee.employeename +
            " added to " +
            this.departmentName);
    }
    displayDepartment() {
        console.log("Department ID:", this.departmentId);
        console.log("Department Name:", this.departmentName);
        console.log("Location:", this.departmentInfo.location);
        console.log("Total Employees:", this.departmentInfo.totalEmployees);
    }
}
exports.Department = Department;
// Named Export
