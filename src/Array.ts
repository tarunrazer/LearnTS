const duties: string[] = ["Coding", "Testing", "Debugging"];

duties.push("Documentation");

duties.map((duty) => {
    console.log(`Duty: ${duty}`);
});

let employeeLocker: [number, string] = [101, "Tarun"];

console.log(`Employee ID: ${employeeLocker[0]}, Employee Name: ${employeeLocker[1]}`);