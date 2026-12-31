"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const person = {
    firstName: "Tarun",
    lastName: "Kumar",
    age: 30,
    isAdult: true,
    duties: ["Developing applications", "Code review"],
    car: null,
    bike: undefined,
    work: () => {
        console.log("Working...");
    },
    salary: 50000n,
    logo: Symbol("personLogo")
};
for (const key in person) {
    if (Object.prototype.hasOwnProperty.call(person, key)) {
        const value = person[key];
        console.log(`Type of '${key}' is ${typeof value}`);
    }
}
//# sourceMappingURL=Interface.js.map