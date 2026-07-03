let cattofailure = 9;

cattofailure ++;                  // increments by 1
cattofailure += 9;                // increments by given number

let cattosuccess = 2;

cattosuccess --;                  // decrements by 1
cattosuccess -= 2;                // decrements by given number

let rodya;                        // undefined 
console.log ("rodya is", rodya);   

/* undeclared variable would be one who isn't stated at all and unfortunately, 
   error shown will be "not defined" 
   instead of smth like not declared */

/* also a const variable if not defined at the time of declaration will remain 
   undefined bcs value cannot be 
   changed after declaration */

   rodya = null; /* null is an empty value that you have to explicitly assign 
   to variables so null is essentially
   a bit different than undefined bcs it does have an assigned value that's 
   just empty */

   console.log ("rodya is", rodya);   

   console.log(`raskolnikov likes ${rodya} except sonya and is confused about ${cattofailure} and ${cattosuccess}`);
   
   /* this is a template literal that you can use to format output but KEY is using
    backticks otherwise ts might just backfire */ 