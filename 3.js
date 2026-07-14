let cattofailure = 9;

cattofailure ++;                  // increments by 1
cattofailure += 9;                // increments by given number

let cattosuccess = 2;

cattosuccess --;                  // decrements by 1
cattosuccess -= 2;                // decrements by given number

let rodya;                        // undefined 
console.log ("rodya is", rodya);   

/* undeclared variable would be one which isn't stated at all and unfortunately, 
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
    backticks otherwise this shit might just backfire */ 

    summary = `${cattofailure} is true`;
    console.log(summary);

    /* another way of using template literals */

    let op = "20";
    let po = 49;

    console.log(op + po);

    console.log(2 * op);

    /* as you an observe in the above results that javascript are kinda weird.
       so javascript is dynamically typed unlike c or c++ (where we determine
       the variable type while declaring), so it determines the variable type
       at runtime. now, javascript is also weakly typed which means that when
       different types of variables interact like above, it behaves oddly. 
       it might convert one variable type to another as it deems fit. 

       so, javascript is both dynamically and weakly typed. */

       const q = 3, i = 3;

       // same line declaration 
       // javascript is single threaded, jit compiled and garbage collected
       // strings can also use single quotes


