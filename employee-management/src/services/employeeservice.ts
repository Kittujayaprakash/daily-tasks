
import Employee, { employeedetails } from "../models/employee";
import { Department } from "../models/department";
import Manager from "../models/manager";

// Employee Service Class
export class EmployeeService {

    // Array of Employee Objects
    private employees: Employee[] = [];

    private departments: Department[] = [];

    // Add Employee
    addEmployee(employee: Employee): void {

        const existingEmployee = this.employees.find(
            emp => emp.employeeid === employee.employeeid
        );

        if (existingEmployee) {
            console.log("Employee ID already exists");
            return;
        }

        this.employees.push(employee);

        console.log("Employee Added Successfully");

    }

    // Update Salary
    updateSalary(
        employeeId: number,
        newSalary: number
    ): void {

        const employee = this.getEmployee(employeeId);

        if (employee) {

            employee.updateSalary(newSalary);

        } else {

            console.log("Employee Not Found");

        }

    }

    // Get Employee
    getEmployee(employeeId: number): Employee | undefined {

        return this.employees.find(
            emp => emp.employeeid === employeeId
        );

    }

    // Display All Employees
    displayEmployees(): void {

        console.log("\n===== EMPLOYEE LIST =====");

        this.employees.forEach(employee => {

            console.log(
                employee.employeeid,
                employee.employeename,
                employee.email,
                employee.salary
            );

        });

    }

    // Add Department
    addDepartment(department: Department): void {

        this.departments.push(department);

        console.log("Department Added Successfully");

    }

    // Assign Employee to Department
    assignEmployee(
        employeeId: number,
        departmentId: number
    ): void {

        const employee = this.getEmployee(employeeId);

        const department = this.departments.find(
            dept => dept.departmentId === departmentId
        );

        if (employee && department) {

            if (employee.departmentid !== departmentId) {
                console.log("Employee Department ID does not match");
                return;
            }

            if (
                department.employees.some(
                    emp => emp.employeeid === employeeId
                )
            ) {
                console.log("Employee already assigned");
                return;
            }

            department.addEmployee(employee);

        } else {

            console.log("Employee or Department Not Found");

        }

    }

    // Display Departments
    displayDepartments(): void {

        console.log("\n===== DEPARTMENT DETAILS =====");

        this.departments.forEach(department => {
            department.displayDepartment();
        });

    }

    // Display Manager
    displayManager(manager: Manager): void {

        manager.displayManagerDetails();

    }

    // Demonstrate Interface
    displayEmployeeDetails(details: employeedetails): void {

        console.log("\n===== EMPLOYEE INTERFACE DATA =====");
        console.log(details);

    }

}
