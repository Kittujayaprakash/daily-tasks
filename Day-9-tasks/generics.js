"use strict";
function addition(a, b, c) {
    console.log(typeof a);
    return a;
}
console.log(addition(10, "Hello", true));
console.log(addition(true, null, undefined));
//generics in arrays
function arrays(arr) {
    return arr;
}
console.log(arrays([10, 20, 30, 40]));
console.log(arrays([10, true, { name: "teja" }, "typescript"]));
//generics in classes
class list {
    data;
    list;
    constructor() {
        this.list = [];
        this.data = null;
    }
    pushelement(data) {
        this.list.push(data);
    }
    getelements() {
        return this.list;
    }
}
let l1 = new list();
l1.pushelement(10);
l1.pushelement(20);
l1.pushelement("Hello");
l1.pushelement(true);
console.log(l1.getelements());
