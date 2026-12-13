"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const employee_1 = __importDefault(require("./employee"));
// Default Export
class Manager extends employee_1.default {
    constructor(employeeId, employeeName, email, salary, departmentId, teamSize) {
        super(employeeId, employeeName, email, salary, departmentId);
        this.teamSize = teamSize;
    }
    displayManagerDetails() {
        console.log("Manager Name:", this.employeename);
        console.log("Manager ID:", this.employeeid);
        console.log("Team Size:", this.teamSize);
    }
}
exports.default = Manager;
