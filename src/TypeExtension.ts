type SimpleJob = {
    codingLanguage: string,
    sourceControl: string
}

type ComplexJob = SimpleJob & {
    frameworks: string[],
    databases: string[]
}

let complexJob: ComplexJob = {
    codingLanguage: "TypeScript",
    sourceControl: "Git",
    frameworks: ["React", "Node.js"],
    databases: ["MongoDB", "PostgreSQL"],
}


