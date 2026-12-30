import { randomBytes } from 'crypto';

export type Employee = {
    id: string;
    name: string;
    email: string;
    department: string;
    salary: number;
};

function generateRandomId() {
    return randomBytes(10).toString('hex');
}

export function createEmployee(name: string, email: string, department: string, salary: number): Employee {
    return {
        id: generateRandomId(),
        name: name,
        email: `${name}@company.com`,
        department: department,
        salary: salary
    }
}

const Peter = createEmployee("Peter Parker", "peter.parker@company.com", "Engineering", 75000);
const Mary = createEmployee("Mary Jane", "mary.jane@company.com", "Marketing", 65000);
const allNewEmployees: Employee[] = [Peter, Mary];

const sendWelcomeEmail = (employee: Employee) => {
    console.log(`Sending welcome email to ${employee.name} at ${employee.email}`);
    console.log(`Welcome to the ${employee.department} department! Your starting salary is $${employee.salary}.`);
}

allNewEmployees.forEach(employee => sendWelcomeEmail(employee));