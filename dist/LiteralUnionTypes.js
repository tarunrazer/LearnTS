"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const bestProgrammer = 'Programmer';
function getSalaryForPosition(position) {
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
//# sourceMappingURL=LiteralUnionTypes.js.map