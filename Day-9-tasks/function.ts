namespace college{
    export class student {
        displaystudent():void{
            console.log("student details");

        }
    }
    export class teacher{

        displayteacher():void{
        console.log("teacher details");
        }
    }
    export class subject{
        displaysubject():void{
            console.log("subject details");
        }
    }
}
let s=new college.student;
let t=new college.teacher;
let su=new college.subject;
s.displaystudent();
t.displayteacher();
su.displaysubject();