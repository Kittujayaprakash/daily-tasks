"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.required = required;
exports.validaterequired = validaterequired;
const requiredproperties = new WeakMap();
function required(target, propertykey) {
    const properties = requiredproperties.get(target) || [];
    properties.push(propertykey);
    requiredproperties.set(target, properties);
}
function validaterequired(instance) {
    const prototype = Object.getPrototypeOf(instance);
    const properties = requiredproperties.get(prototype) || [];
    for (const property of properties) {
        const value = instance[property];
        if (value === undefined ||
            value === null ||
            (typeof value === "string" && value.trim() === "") ||
            (typeof value === "number" && value <= 0)) {
            throw new Error(property + "is required and must have a valid value");
        }
    }
    console.log("required property validation successful");
}
