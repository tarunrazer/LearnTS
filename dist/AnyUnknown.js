"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let queryResult = "Hello, World!";
console.log(`Type of queryResult is ${typeof queryResult}`);
function getSalaryFromExternalSource(employeeId) {
    if (employeeId === 123) {
        return 50000; // number
    }
    else if (employeeId === 456) {
        return "Fifty Thousand"; // string
    }
}
let salary = getSalaryFromExternalSource(123);
if (typeof salary === "number") {
    console.log(`Salary is a number: ${salary}`);
}
if (typeof salary === "string") {
    console.log(`Salary is a string: ${salary}`);
}
if (typeof salary === "object" && salary !== null && 'history' in salary) {
    console.log(`Salary history is available: ${salary.history}`);
}
//# sourceMappingURL=AnyUnknown.js.map