"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
const logclass_1 = require("../decorators/logclass");
const logmethod_1 = require("../decorators/logmethod");
const required_1 = require("../decorators/required");
let employee = class employee {
    constructor(employeeid, employeeName, email, salary, departmentId, phone) {
        this.employeeid = employeeid;
        this.employeename = employeeName;
        this.email = email;
        this.salary = salary;
        this.departmentid = departmentId;
        this.phone = phone;
        this.isActive = true;
        this.status = "active";
        (0, required_1.validaterequired)(this);
    }
    displayDetails() {
        console.log("Employee ID:", this.employeeid);
        console.log("Employee Name:", this.employeename);
        console.log("Email:", this.email);
        console.log("Salary:", this.salary);
        console.log("Department ID:", this.departmentid);
        console.log("Status:", this.status);
        console.log("Active:", this.isActive);
        console.log("Phone:", this.phone ?? "Not Provided");
    }
    updateSalary(newSalary) {
        if (newSalary <= 0) {
            throw new Error("Salary must be greater than zero");
        }
        this.salary = newSalary;
        console.log("Salary Updated Successfully");
    }
};
__decorate([
    required_1.required
], employee.prototype, "employeeid", void 0);
__decorate([
    required_1.required
], employee.prototype, "employeename", void 0);
__decorate([
    required_1.required
], employee.prototype, "email", void 0);
__decorate([
    logmethod_1.logmethod
], employee.prototype, "displayDetails", null);
__decorate([
    logmethod_1.logmethod
], employee.prototype, "updateSalary", null);
employee = __decorate([
    logclass_1.logclass
], employee);
exports.default = employee;
