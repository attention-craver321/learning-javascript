function getName (firstName, surName) {
    return firstName + surName;
}

console.log(getName("rebecca ", "kuang"));

/* in JS,
   functions are declared as usual
*/

/* function hoisting in JS refers to the fact that functions can be 
   used before their declaration
*/

/* in JS, a function can only return one value. multiple return values 
   aren't allowed.
   also, instead of throwing an error, javascript just returns the last 
   one.
*/

/* FUNCTION AS VALUE : js allows functions to be treated like any other
   variable. so, we can use it as a parameter, assign it to variables, etc.
*/


function greet() {
    return "Hello, student!";
}

function sayHello(greet) {
    console.log(greet());
}

sayHello(greet);

/* LOL, let's unpack return and print :
   
   so, an easy analogy would be that printing would mean that you are
   displaying something on say, a whiteboard. 
   returning would be handing back some concrete object to someone.

   so, displaying does not return anything.

   similarly, console.log doesn't hold an actual value(holds undefined tho) 
   like a return statement, it just displays according to the input.

   thus, a function having only console.log wouldn't return any value.

   this is the core difference between the two.

*/

function add (a,b) {
    return a + b;
}

function multiply (a,b) {
    return a * b;
}

function calculate (a,b,operation) {
    let result = operation(a,b);
    return result;
}

console.log(calculate(7,9,add));
console.log(calculate(8,8,multiply));

function double(n) {
    return 2 * n;
}

function square(n) {
    return n * n;
}

let myOperation = double;

function processNumber(n, operation) {
    let result = operation(n);
    return result;
}

console.log(processNumber(5,square));
console.log(processNumber(6,myOperation));

function addMarks(marks) {
    return marks + 5;
}

function deductMarks(marks) {
    return marks - 3;
}

function getPercentage(marks) {
    return (marks / 100) * 100;
}

let selectedOperation = addMarks;

function analyzeStudent(marks, operation) {
    let result = operation(marks);
    return result;
}

console.log(analyzeStudent(89,deductMarks));
console.log(analyzeStudent(93.6,getPercentage));
console.log(analyzeStudent(67,selectedOperation));
