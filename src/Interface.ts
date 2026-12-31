interface Person {
    firstName: string;
    lastName: string;
    age: number;
    isAdult: boolean;
    duties: string[];
    car: null;
    bike: undefined;
    work: () => void;
    salary: bigint;
    logo: symbol;
}

const person: Person = {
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
        const value = person[key as keyof Person];
        console.log(`Type of '${key}' is ${typeof value}`);
    }
}