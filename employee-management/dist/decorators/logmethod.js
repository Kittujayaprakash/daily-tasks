"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.logmethod = logmethod;
function logmethod(target, propertykey, descriptor) {
    const originalmethod = descriptor.value;
    descriptor.value = function (...args) {
        console.log("--------------------------");
        console.log("method executed:", propertykey);
        const result = originalmethod.apply(this, args);
        console.log("method execution completed");
        return result;
    };
    return descriptor;
}
