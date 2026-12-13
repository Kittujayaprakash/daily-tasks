
import Employee from "./employee";

// Default Export
export default class Manager extends Employee {

    teamSize: number;

    constructor(
        employeeId: number,
        employeeName: string,
        email: string,
        salary: number,
        departmentId: number,
        teamSize: number
    ) {

        super(
            employeeId,
            employeeName,
            email,
            salary,
            departmentId
        );

        this.teamSize = teamSize;

    }

    displayManagerDetails(): void {

        console.log("Manager Name:", this.employeename);
        console.log("Manager ID:", this.employeeid);
        console.log("Team Size:", this.teamSize);

    }

}
