namespace CollegeManagementSystem {
    interface studenttype {
        name: string;
        age: number;
        branch: string;
        email: string;
    }

    interface teachertype {
        name: string;
        age: number;
        email: string;
        salary: number;
       
    }

    export class students {
        studentdetails: studenttype; 
        constructor(studentdetails: studenttype) {
            this.studentdetails = studentdetails;
        }

        public getstudentdetails(): studenttype {
            return this.studentdetails;
        }
    }

    export class teachers {
        teacherdetails: teachertype;
        constructor(teacherdetails: teachertype) {
            this.teacherdetails = teacherdetails;
        }

        getteacherdetails(): teachertype {
            return this.teacherdetails;
        }
    }

    export function collegedetails(){
        console.log("...welcome to wit....");
    }
}
let std1=new CollegeManagementSystem.students({name:"kittu",age:21,branch:"cse",email:"kittu@gmail.com",})
console.log(std1.getstudentdetails());
let te1=new CollegeManagementSystem.teachers({name:"thiru",age:21,email:"kittu@gmail.com",salary:2000})
console.log(te1.getteacherdetails());