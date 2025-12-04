// This will not be accessible outside this - Declarations within a module are scoped (encapsulated) to that module
export const privateValue = "Private value";



// step 1: Export the required functions / variables

function add(x, y) {
    return x + y;
}

function subtract(x, y) {
    return x - y;
}

function multiply(x, y) {
    return x * y;
}

function square(x) {
    return x * x;
}

export {
    add,
    subtract,
    square,
    multiply
}