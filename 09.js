function convertTemperature(temp,convertor) {
    let result = convertor(temp);
    console.log(result);
}

convertTemperature(
    80,
    function (temp) {
       return (temp * 9/5) + 32;
    }
);
convertTemperature(
    80,
    function (temp) {
       return temp + 273.15
    }
);

/* ANONYMOUS FUNCTIONS refer to functions that are not named. usually used
   for functions that will only be used once or used to pass functions as 
   arguements.
   
   when passing as arguements, a trick is to picture the function as if
   you were writing a normal function for it.

*/

function calculateDiscount(price, discountRule) {
    let discount = discountRule(price);
    let finalPrice = price - discount;

    console.log(`Original: ${price}`);
    console.log(`Discount: ${discount}`);
    console.log(`Final price: ${finalPrice}`);
}

calculateDiscount (2000,
    function (price) {
        if (price > 1000) {
           let discount = 20 / 100 * price;
           return discount;
        }
        else {
           let discount = 10 / 100 * price;
           return discount;
        }
    }
);

calculateDiscount (800,
    function (price) {
        if (price > 1500) {
           let discount = 300;
           return discount;
        }
        else {
           let discount = 50;
           return discount;
        }
    }
)

/* DEFAULT PARAMETERS -
   you can use default parameters in case an input value is not
   entered for a field.
*/

function cost (price = 0, tax = 5) {
    let totalCost = price + tax;
    console.log(totalCost);
    return totalCost;
}

cost();

/* IMMEDIATE INVOCATION -
   a function can be invoked immediately after it's defined using this.

   can be used for single expression stuff or smth called async
   apparently.
*/

(function (){
    console.log("at least i'm alive");
})();

let price = (function (basePrice, profitAmount) {
                let total = basePrice + profitAmount;
                return total;
})(75,5);

console.log(price);

