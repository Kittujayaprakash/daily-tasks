
import Employee from "./employee";

export class Department {

    departmentId: number;
    departmentName: string;

  
    employees: Employee[];

    
    departmentInfo: {
        location: string;
        totalEmployees: number;
    };

    constructor(
        departmentId: number,
        departmentName: string,
        location: string
    ) {

        this.departmentId = departmentId;
        this.departmentName = departmentName;

        this.employees = [];

        this.departmentInfo = {
            location: location,
            totalEmployees: 0
        };

    }

    addEmployee(employee: Employee): void {

        this.employees.push(employee);

        this.departmentInfo.totalEmployees =
            this.employees.length;

        console.log(
            employee.employeename +
            " added to " +
            this.departmentName
        );

    }

    displayDepartment(): void {

        console.log("Department ID:", this.departmentId);
        console.log("Department Name:", this.departmentName);
        console.log("Location:", this.departmentInfo.location);
        console.log(
            "Total Employees:",
            this.departmentInfo.totalEmployees
        );

    }

}

// Named Export
