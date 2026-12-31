"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const JohnSalary = {
    amount: 50000,
    // bonus: 0.15,
    currency: 'USD'
};
const John = {
    name: 'John Doe',
    salary: {
        amount: 50000,
        bonus: 0.15,
        currency: 'USD'
    }
};
function paySalary(employee, extraWork) {
    console.log(`Paying salary of ${employee.salary.amount} ${employee.salary.currency} to ${employee.name}`);
    if (employee.salary.bonus) {
        console.log(`Including bonus of ${employee.salary.bonus * 100}%`);
    }
    if (extraWork) {
        console.log(`Extra work done: ${extraWork}`);
    }
}
paySalary(John, "Project X");
paySalary(John);
//# sourceMappingURL=OptionalModifier.js.map