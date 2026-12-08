let maxlim = 59;
let num = 59;

if (num < maxlim) {
    console.log("yay!");
}
else if (num === maxlim) {
    console.log("umm");
}
else {
    console.log("nay");
}

/* === equal to
!== not equal to */

console.log(5===5);
console.log(5=="5");
console.log(5!==6);
console.log(5!="6");

/* === and !== are strict equality and inequality, where values need to be the
   same or unequal. this is what is recommended to be used in nearly all cases.

   = and != are loose equality and inequality where nearly same values such
   as the given example where they only differ across variable types like
   string and int are considered equal.
   
   all other operators are same as other languages. */
