/* ternary operator :
   let var = (condition) ? return this : else return this
   
   it is important to note that this should be used only for simple conditional operations */

let age = 10;

const person = (age >= 18) ? "Adult" : "Minor";
console.log(person);

/* truthy and falsy -
   
   so, if imagine there's some conditional statement without any condition explicitly stated, in that case
   javascript would assume certain types of values to be truthy and others to be falsy.

   truthy values in js - any non-empty string, any number except 0, empty array and object, true
   falsy values in js - false, 0, -0, on, "" (empty string), null, undefined, NaN                     */

   let str = -0;

   if (str) {
    console.log("it's a toy");
   }
   else {
    console.log("duh...")
   }

/* nullish coalescing -
   
   if a value is null, then an alternative result is displayed. if not, then its orignal value is displayed. */

let lane = null;
console.log(lane ?? "lame");

let catto = "meow";
console.log(catto ?? "purr");
