type Salary = { amount: number }

function isSalary(arg: unknown): arg is Salary {
    return (('amount' in (arg as Salary)) && typeof (arg as Salary).amount === 'number');
}

function paySalary(arg: unknown) {
    if (isSalary(arg)) {
        console.log(`Paying salary of ${arg.amount}`);
    } else {
        console.log('Not a valid salary object');
    }
}

