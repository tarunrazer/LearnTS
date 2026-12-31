type Programmer = 'Programmer';
type Designer = 'Designer';
type Manager = 'Manager';   

const bestProgrammer: Programmer = 'Programmer';

type positionType = Programmer | Designer | Manager;

type position = 'Programmer' | 'Designer' | 'Manager';

function getSalaryForPosition(position: positionType): number  | string {
    switch (position) {
        case 'Programmer':
            return 80000;
        case 'Designer':
            return 70000;
        case 'Manager':
            return 90000;
        default:
            return "We don't have a salary for this ${position}.";
    }

}

console.log(getSalaryForPosition('Programmer')); // Returns 80000