"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const position = 'Designer';
const colleague1 = {
    name: 'Alice',
    age: 30,
    position: 'Designer'
};
const myOherColleague = {
    name: 'Bob',
    age: 35,
    position: 'Programmer',
    tasks: ['Coding', 'Testing', 'Debugging']
};
const myColleague = {
    name: 'Charlie',
    age: 28,
    position: 'Manager',
    greetback: () => {
        console.log("Hello, Charlie!");
    }
};
function greetColleague(colleague) {
    console.log(`Hello, ${colleague.name}! You are a ${colleague.position}.`);
    if (colleague.greetback) {
        colleague.greetback();
    }
}
greetColleague(colleague1);
greetColleague(myColleague);
greetColleague(myOherColleague); // This will cause a TypeScript error because myOherColleague does not match the colleague type
//# sourceMappingURL=TypeAliases.js.map