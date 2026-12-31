"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function getNumberValue(arg) {
    if (typeof arg === 'number') {
        return arg;
    }
    if (typeof arg === 'string') {
        return Number(arg);
    }
    throw new Error('Argument is not a number or string');
}
//# sourceMappingURL=PrimitiveNarrowing.js.map