
class demo {
    title = "demo super class";
    display() {
        console.log("hello");
    }
}
class text extends demo {
    testmethod() {
        console.log("this is test method present in sub class ");
    }
}
class project extends text {
    projectproperties() {
        console.log("this is project present in this  ");
        this.display();
        this.testmethod();
    }
}
let t1 = new project();
t1.projectproperties();
