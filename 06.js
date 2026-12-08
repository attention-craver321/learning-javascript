/* && - AND , || - OR , ! - NOT */

// for AND - check if student passed

let marks = 45;
let attendance = 73;

if (marks >= 35 && attendance >= 75)
{
    console.log("student has passed");
}
else
{
    console.log("student failed");
}

// for OR - check if day is weekend

let day = "saturday";

if (day === "saturday" || day === "sunday")
{
    console.log("it is weekend yay XD");
}
else {
    console.log("it is not weekend");
}

// for NOT - check if number is zero

let num = 0;

if ((num===0))
{
    console.log("it is zero duh");
}
else
{
    console.log("it is not zero hmm");
}

/* SWITCH CASE */

let num1 = 49, num2 = 96;
let operator = "-";

function calculator(num1, num2, operator) {

switch (operator)
    {
        case "+":
            return num1 + num2;
            break;
        case "-":
            return num1 - num2;
            break;
        case "*":
            return num1 * num2;
            break;
        case "/":
            return num1 / num2;
            break;
        default:
            return "invalid operator";
            break;
    }
}

console.log(calculator(num1,num2,operator));

/* the catch of using switch case in javascript is that you cannot use return if you don't have it under a 
   function. if not inside a function, you'll have to print it using console.log() or assign the result to a
   variable */
