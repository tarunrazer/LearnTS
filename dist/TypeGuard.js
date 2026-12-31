"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function isSalary(arg) {
    return (('amount' in arg) && typeof arg.amount === 'number');
}
function paySalary(arg) {
    if (isSalary(arg)) {
        console.log(`Paying salary of ${arg.amount}`);
    }
    else {
        console.log('Not a valid salary object');
    }
}
//# sourceMappingURL=TypeGuard.js.map