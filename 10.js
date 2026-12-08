let nameA = "apple";
let width = 8;

let apple = {
    name : nameA,
    radius : 5,
    colour : "red",
    weight : 10,
    width,
};

console.log(apple.colour);
      
apple.numseeds = 10;
apple.colour = "green";

console.log(apple.colour);
console.log(apple.name);
console.log(apple.numseeds);

let product = {
    name: "Wireless Mouse",
    stock: 8,
    price: 1200,
    availability: "Unknown",
    category: "Electronics"
};

// MYSTERIOUS VENDING MACHINE :

let vendingMachine = {
    chips: {
        price: 20,
        stock: 5
    },
    juice: {
        price: 35,
        stock: 3
    },
    chocolate: {
        price: 25,
        stock: 4
    }
};

function purchaseProduct(product, quantity, money) {
    switch (product) {
        case "chips":
            if (vendingMachine.chips.stock>=quantity) {
                let totalCost = quantity * vendingMachine.chips.price;
                if (money>=totalCost) {
                    vendingMachine.chips.stock = vendingMachine.chips.stock - quantity;
                let remainingMoney = money - totalCost;
                return `successful purchase of chips.
                    total money spent: ${totalCost},
                    remaining amount: ${remainingMoney},
                    quantity purchased: ${quantity}`; }
                else {
                    return "insufficient money";
                }
            }
            else {
                return "not enough stock";
            }
        break;
        case "juice":
             if (vendingMachine.juice.stock>=quantity) {
                let totalCost = quantity * vendingMachine.juice.price;
                if (money>=totalCost) {
                    vendingMachine.juice.stock = vendingMachine.juice.stock - quantity;
                let remainingMoney = money - totalCost;
                return `successful purchase of juice.
                    total money spent: ${totalCost},
                    remaining amount: ${remainingMoney},
                    quantity purchased: ${quantity}`; }
                else {
                    return "insufficient money";
                }
            }
            else {
                return "not enough stock";
            }
        break;
        case "chocolate":
             if (vendingMachine.chocolate.stock>=quantity) {
                let totalCost = quantity * vendingMachine.chocolate.price;
                if (money>=totalCost) {
                   vendingMachine.chocolate.stock = vendingMachine.chocolate.stock - quantity;
                let remainingMoney = money - totalCost;
                return `successful purchase of chocolate.
                    total money spent: ${totalCost},
                    remaining amount: ${remainingMoney},
                    quantity purchased: ${quantity}`; }
                else {
                    return "insufficient money";
                }
            }
            else {
                return "not enough stock";
            }
        break;
        default:
            return "invalid option" 
        break;
    }
}

console.log(purchaseProduct("chips", 2, 50));

console.log(purchaseProduct("chips", 2, 50));

console.log(vendingMachine.chips.stock);

/* Optional Chaining -
   used when we expect that annobject may not exist, rather than smth 
   that is essential to exist. error is imprtant in that case as it 
   helps to deal with the problem earlier on.
   
*/

return apple.price?.baseCost;
