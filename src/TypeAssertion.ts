type SimpleJob = {
    codingLanguage: string,
    sourceControl: string,
}

type ComplexJob = {
    codingLanguage: string,
    sourceControl: string,
    frameworks: string[],
    databases: string[],
}

type QAJob = {
    testingTools: string[],
    bugTrackingTools: string[],
}

let simpleJob: SimpleJob = {
    codingLanguage: "JavaScript",
    sourceControl: "Git",
}

let complexJob: ComplexJob = {
    codingLanguage: "TypeScript",
    sourceControl: "Git",
    frameworks: ["React", "Node.js"],
    databases: ["MongoDB", "PostgreSQL"],
}
let qaJob: QAJob = {
    testingTools: ["Selenium", "Jest"],
    bugTrackingTools: ["JIRA", "Bugzilla"],
}   

simpleJob = complexJob; // ✅ Valid assignment
complexJob = simpleJob as ComplexJob; // ✅ Valid type assertion
complexJob = qaJob as unknown as ComplexJob; // ❌ Invalid type assertion, but allowed due to TypeScript's structural typing
