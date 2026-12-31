type bonusPercent = 0.1 | 0.15 | 0.2;

type Salary = {
    amount: number;
    bonus?: bonusPercent; // Optional property
    currency: 'USD' | 'EUR' | 'GBP';
};

type Employee = {
    name: string,
    salary: Salary;
}

const JohnSalary: Salary = {
    amount: 50000,
    // bonus: 0.15,
    currency: 'USD'
}

const John: Employee = {
    name: 'John Doe',
    salary: {
        amount: 50000,
        bonus: 0.15,
        currency: 'USD'
    }
}

function paySalary(employee: Employee, extraWork?: string) {
    console.log(`Paying salary of ${employee.salary.amount} ${employee.salary.currency} to ${employee.name}`);
    if (employee.salary.bonus) {
        console.log(`Including bonus of ${employee.salary.bonus * 100}%`);
    }
    if (extraWork) {
        console.log(`Extra work done: ${extraWork}`);
    }
}

paySalary(John, "Project X")
paySalary(John);

