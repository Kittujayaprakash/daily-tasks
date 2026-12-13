"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.logclass = logclass;
function logclass(target) {
    console.log("=======================");
    console.log("class decorator executed");
    console.log("class name:", target.name);
    console.log("=====================");
}
