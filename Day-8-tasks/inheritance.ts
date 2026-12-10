class demo{
    title:string="demo super class";
    display():void{
        console.log("hello");
    }
}
class text extends demo{
    testmethod():void{
        console.log("this is test method present in sub class ");
    }
}
class project extends text{
    projectproperties():void{
        console.log("this is project present in this  ");
        this.display();
        this.testmethod();
   
    }
}

let t1=new project();
t1.projectproperties();



