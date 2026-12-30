"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createEmployee = createEmployee;
const crypto_1 = require("crypto");
function generateRandomId() {
    return (0, crypto_1.randomBytes)(10).toString('hex');
}
function createEmployee(name, email, department, salary) {
    return {
        id: generateRandomId(),
        name: name,
        email: `${name}@company.com`,
        department: department,
        salary: salary
    };
}
const Peter = createEmployee("Peter Parker", "peter.parker@company.com", "Engineering", 75000);
const Mary = createEmployee("Mary Jane", "mary.jane@company.com", "Marketing", 65000);
const allNewEmployees = [Peter, Mary];
const sendWelcomeEmail = (employee) => {
    console.log(`Sending welcome email to ${employee.name} at ${employee.email}`);
    console.log(`Welcome to the ${employee.department} department! Your starting salary is $${employee.salary}.`);
};
allNewEmployees.forEach(employee => sendWelcomeEmail(employee));
//# sourceMappingURL=EmployeeManager.js.map