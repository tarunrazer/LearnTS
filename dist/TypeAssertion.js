"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let simpleJob = {
    codingLanguage: "JavaScript",
    sourceControl: "Git",
};
let complexJob = {
    codingLanguage: "TypeScript",
    sourceControl: "Git",
    frameworks: ["React", "Node.js"],
    databases: ["MongoDB", "PostgreSQL"],
};
let qaJob = {
    testingTools: ["Selenium", "Jest"],
    bugTrackingTools: ["JIRA", "Bugzilla"],
};
simpleJob = complexJob; // ✅ Valid assignment
complexJob = simpleJob; // ✅ Valid type assertion
complexJob = qaJob; // ❌ Invalid type assertion, but allowed due to TypeScript's structural typing
//# sourceMappingURL=TypeAssertion.js.map