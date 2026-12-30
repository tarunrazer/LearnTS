"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function greet(name) {
    console.log(`Hello, ${name}!`);
    return `Hello, ${name}!`;
}
const greeting = greet("Tarun");
function greetJohn(name) {
    console.log(`Hello, ${name}!`);
    return `Hello, ${name}!`;
}
const johnGreeting = greetJohn("John");
const greetToConsole = (name) => {
    console.log(`Hello, ${name}!`);
};
greetToConsole("Tarun");
function greetMultiple(...names) {
    names.forEach(name => {
        console.log(`Hello, ${name}!`);
    });
}
greetMultiple("Tarun", "Alice", "Bob");
//# sourceMappingURL=Function.js.map