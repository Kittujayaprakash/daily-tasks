"use strict";
var college;
(function (college) {
    class student {
        displaystudent() {
            console.log("student details");
        }
    }
    college.student = student;
    class teacher {
        displayteacher() {
            console.log("teacher details");
        }
    }
    college.teacher = teacher;
    class subject {
        displaysubject() {
            console.log("subject details");
        }
    }
    college.subject = subject;
})(college || (college = {}));
let s = new college.student;
let t = new college.teacher;
let su = new college.subject;
s.displaystudent();
t.displayteacher();
su.displaysubject();
