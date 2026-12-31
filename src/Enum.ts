enum Position {
    Programmer,
    Designer,
    Manager,
    Tester
}

type Employee = {
    name: string,
    position: Position
}

function payBonus(employee: Employee) {
    if (employee.position === Position.Programmer) {
        console.log(`Paying bonus to ${employee.name} who is a Programmer`);
    } else if (employee.position === Position.Designer) {
        console.log(`Paying bonus to ${employee.name} who is a Designer`);
    }
}

payBonus({ name: "Tarun", position: Position.Programmer });