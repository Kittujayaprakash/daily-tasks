"use strict";
var collegemanagementsystem;
(function (collegemanagementsystem) {
    class students {
        studentdetails;
        constructor(studentdetails) {
            this.studentdetails = studentdetails;
        }
        getstudentdetails() {
            return this.studentdetails;
        }
    }
    collegemanagementsystem.students = students;
    class teachers {
        teacherdetails;
        constructor(teacherdetails) {
            this.teacherdetails = teacherdetails;
        }
        getteacherdetails() {
            return this.teacherdetails;
        }
    }
    collegemanagementsystem.teachers = teachers;
    function collegedetails() {
        console.log("...welcome to wit....");
    }
    collegemanagementsystem.collegedetails = collegedetails;
})(collegemanagementsystem || (collegemanagementsystem = {}));
