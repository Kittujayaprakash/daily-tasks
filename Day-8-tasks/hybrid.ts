interface Employee {
    id: number;
    name: string;
    salary: number;

    displayDetails(): void;
    calculateSalary(): void;
}
interface Developer extends Employee {
    writeCode(): void;
    debugCode(): void;
}
interface Test extends Employee {
    manualTesting(): void;
    findBugs(): void;
}
interface SeniorDeveloper extends Developer {
    reviewCode(): void;
    designSystem(): void;
}
interface AutomationTester extends Test {
    writeTestScript(): void;
    executeScript(): void;
}
class ProjectLead implements SeniorDeveloper, AutomationTester {
    id: number = 101;
    name: string = "Kittu";
    salary: number = 80000;
    
    displayDetails(): void {
        console.log("ID:", this.id);
        console.log("Name:", this.name);
        console.log("Salary:", this.salary);
    }

    calculateSalary(): void {
        console.log("Salary:", this.salary);
    }

    writeCode(): void {
        console.log(this.name, "is writing code");
    }

    debugCode(): void {
        console.log(this.name, "is debugging code");
    }

    manualTesting(): void {
        console.log(this.name, "is doing manual testing");
    }

    findBugs(): void {
        console.log(this.name, "is finding bugs");
    }

    reviewCode(): void {
        console.log(this.name, "is reviewing code");
    }

    designSystem(): void {
        console.log(this.name, "is designing system");
    }

    writeTestScript(): void {
        console.log(this.name, "is writing test script");
    }

    executeScript(): void {
        console.log(this.name, "is executing test script");
    }

    assignTasks(): void {
        console.log(this.name, "is assigning tasks");
    }

    monitorProject(): void {
        console.log(this.name, "is monitoring project");
    }

    generateReport(): void {
        console.log(this.name, "is generating report");
    }
}

let p1 = new ProjectLead();

p1.displayDetails();
p1.calculateSalary();

p1.writeCode();
p1.debugCode();

p1.manualTesting();
p1.findBugs();

p1.reviewCode();
p1.designSystem();

p1.writeTestScript();
p1.executeScript();

p1.assignTasks();
p1.monitorProject();
p1.generateReport();
