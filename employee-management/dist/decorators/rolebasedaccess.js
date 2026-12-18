"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Userdashboard = exports.admindashboard = void 0;
function role(role) {
    return function (target) {
        console.log("class:", target);
        console.log("required role", role);
    };
}
let admindashboard = class admindashboard {
    display() {
        console.log("welcome to admin dashboard");
    }
};
exports.admindashboard = admindashboard;
exports.admindashboard = admindashboard = __decorate([
    role("admin")
], admindashboard);
let Userdashboard = class Userdashboard {
    display() {
        console.log("welcome to user dashboard");
    }
};
exports.Userdashboard = Userdashboard;
exports.Userdashboard = Userdashboard = __decorate([
    role("User")
], Userdashboard);
