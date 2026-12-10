"use strict";
class ProjectLead {
    id = 101;
    name = "Kittu";
    salary = 80000;
    displayDetails() {
        console.log("ID:", this.id);
        console.log("Name:", this.name);
        console.log("Salary:", this.salary);
    }
    calculateSalary() {
        console.log("Salary:", this.salary);
    }
    writeCode() {
        console.log(this.name, "is writing code");
    }
    debugCode() {
        console.log(this.name, "is debugging code");
    }
    manualTesting() {
        console.log(this.name, "is doing manual testing");
    }
    findBugs() {
        console.log(this.name, "is finding bugs");
    }
    reviewCode() {
        console.log(this.name, "is reviewing code");
    }
    designSystem() {
        console.log(this.name, "is designing system");
    }
    writeTestScript() {
        console.log(this.name, "is writing test script");
    }
    executeScript() {
        console.log(this.name, "is executing test script");
    }
    assignTasks() {
        console.log(this.name, "is assigning tasks");
    }
    monitorProject() {
        console.log(this.name, "is monitoring project");
    }
    generateReport() {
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
