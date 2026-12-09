/* OBJECT METHODS -
   methods are functions that are defined on an object.

   this keyword refers to the object itself, like self in python.
*/

const movie = {
  title: "Prisoners",
  rating: 9,
  watched: "yes",
  getSummary() {
    return `I have watched ${this.title} with rating ${this.rating}.`;
  },
};

console.log(movie.getSummary());

/* METHODS MUTATE -
   methods can change properties of their objects as well.

   const keyword doesn't stop you from changing the properties of an object,
   it only stops you from reassigning a value to that variable.
*/

const tree = {
  type: "almond",
  height: 256,
  leaves: "red, yellow and green",
  changeHeight() {
    this.height = this.height / 2;
    return this.height;
  },
};

console.log(tree.changeHeight());

const apple = {
  name: "apple",
  width: 6,
  colour: "red",
};

/* Initializing Props :
   when an object property doesn't exist, it just gives undefined.

   we can check it with not (!) operator as undefined is a falsy value,
   it will return true.

*/

function main() {
  return;

  if (!apple.price) {
    console.log("not for sale");
    return;
  }

  console.log("Hello.");
}

main();

/* the earliest return statement determines just how much of the function 
   gets executed. 
   in the above example, return statement at the very start
   of the function causes the rest of the function to not be executed,
   making it pretty much redundant.
*/

/*STRINGS AS KEYS :
  if a property is dynamic, and users enter a string which you need
  to use for accessing that key, then strings as keys are a great way
  of doing that.

  they use the bracket notation.
*/

const key = "name";


console.log(apple[key]);
 // OR :
 console.log(apple["name"]);

// key is passed as parameter to a function: 

const lastNames = {
    john : "mayer",
    alex : "turner",
    steven : "wilson",
};

function getLastNames (lastNames, firstName) {
    return lastNames[firstName];
}

console.log(getLastNames(lastNames, "john"));

