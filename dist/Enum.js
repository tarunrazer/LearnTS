"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var Position;
(function (Position) {
    Position[Position["Programmer"] = 0] = "Programmer";
    Position[Position["Designer"] = 1] = "Designer";
    Position[Position["Manager"] = 2] = "Manager";
    Position[Position["Tester"] = 3] = "Tester";
})(Position || (Position = {}));
function payBonus(employee) {
    if (employee.position === Position.Programmer) {
        console.log(`Paying bonus to ${employee.name} who is a Programmer`);
    }
    else if (employee.position === Position.Designer) {
        console.log(`Paying bonus to ${employee.name} who is a Designer`);
    }
}
payBonus({ name: "Tarun", position: Position.Programmer });
//# sourceMappingURL=Enum.js.map