function greet(name: string): string {
    console.log(`Hello, ${name}!`);
    return `Hello, ${name}!`;
}

const greeting = greet("Tarun");

function greetJohn(name: 'John') {
    console.log(`Hello, ${name}!`);
    return `Hello, ${name}!`;
}

const johnGreeting = greetJohn("John");

const greetToConsole = (name: string): void => {
    console.log(`Hello, ${name}!`);
}
greetToConsole("Tarun");

function greetMultiple(...names: string[]): void {
    names.forEach(name => {
        console.log(`Hello, ${name}!`);
    });
}
greetMultiple("Tarun", "Alice", "Bob");