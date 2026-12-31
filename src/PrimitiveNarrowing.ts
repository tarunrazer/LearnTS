function getNumberValue(arg: unknown): number {
    if (typeof arg === 'number') {
        return arg;
    } 
    if (typeof arg === 'string') {
        return Number(arg);
    }
    throw new Error('Argument is not a number or string');
}