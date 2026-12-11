"use strict";
class college {
    name;
    location;
    constructor(name, location) {
        this.name = name;
        this.location = location;
    }
    getlocation() {
        return this.location;
    }
}
let myCollege = new college("ABC College", "New York");
console.log("myCollege.getlocation()");
console.log("myCollege.Location()");
