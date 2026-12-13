"use strict";
var CollegeManagementSystem;
(function (CollegeManagementSystem) {
    class students {
        studentdetails;
        constructor(studentdetails) {
            this.studentdetails = studentdetails;
        }
        getstudentdetails() {
            return this.studentdetails;
        }
    }
    CollegeManagementSystem.students = students;
    class teachers {
        teacherdetails;
        constructor(teacherdetails) {
            this.teacherdetails = teacherdetails;
        }
        getteacherdetails() {
            return this.teacherdetails;
        }
    }
    CollegeManagementSystem.teachers = teachers;
    function collegedetails() {
        console.log("...welcome to wit....");
    }
    CollegeManagementSystem.collegedetails = collegedetails;
})(CollegeManagementSystem || (CollegeManagementSystem = {}));
let std1 = new CollegeManagementSystem.students({ name: "kittu", age: 21, branch: "cse", email: "kittu@gmail.com", });
console.log(std1.getstudentdetails());
let te1 = new CollegeManagementSystem.teachers({ name: "thiru", age: 21, email: "kittu@gmail.com", salary: 2000 });
console.log(te1.getteacherdetails());
