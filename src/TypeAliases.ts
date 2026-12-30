type Position = 'Programmer' | 'Designer' | 'Manager'

const position: Position = 'Designer'

type colleague = {
    name: string,
    age: number,
    position: Position,
    greetback?: Function   
}

const colleague1: colleague = {
    name: 'Alice',
    age: 30,   
    position: 'Designer'
}

const myOherColleague: {
    name: string,
    age: number,
    position: Position,
    tasks: string[]
} = {
    name: 'Bob',
    age: 35,    
    position: 'Programmer',
    tasks: ['Coding', 'Testing', 'Debugging']
}

const myColleague: colleague = {
    name: 'Charlie',
    age: 28,       
    position: 'Manager',
    greetback: () => {
        console.log("Hello, Charlie!");
    }   
}

function greetColleague(colleague: colleague) {
    console.log(`Hello, ${colleague.name}! You are a ${colleague.position}.`);
    if (colleague.greetback) {
        colleague.greetback();
    }  
}

greetColleague(colleague1);
greetColleague(myColleague);
greetColleague(myOherColleague); // This will cause a TypeScript error because myOherColleague does not match the colleague type
