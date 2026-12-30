"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let firstName = "Tarun";
let isAdult = true;
let age = 22;
let duties = ["Coding", "Reading", "Writing"];
let car = null;
let bike = undefined;
let work = () => {
    console.log("Working...");
};
let salary = 50n;
let logo = Symbol("Emerald");
let all = [firstName, isAdult, age, duties, car, bike, work, salary, logo];
for (let i = 0; i < all.length; i++) {
    console.log(`Type of '${String(all[i])}' is ${typeof all[i]}`);
}
//# sourceMappingURL=PrimitiveTypes.js.map