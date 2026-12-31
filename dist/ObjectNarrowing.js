"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function meetFounder(founder) {
    if (founder.name === "John Doe") {
        console.log(`Meeting ${founder.name}, who drives a ${founder.car}`);
    }
    else if (founder.name === "Jane Smith") {
        console.log(`Meeting ${founder.name}, who rides a ${founder.bike}`);
    }
}
meetFounder({ name: "John Doe", car: "Tesla Model S" });
meetFounder({ name: "Jane Smith", bike: "Giant TCR Advanced" });
//# sourceMappingURL=ObjectNarrowing.js.map