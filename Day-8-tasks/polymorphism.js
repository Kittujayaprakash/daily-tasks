"use strict";
class Amazon {
    order() {
        console.log("Ordering products from Amazon");
    }
}
class Clothes extends Amazon {
    order() {
        console.log("Ordering Clothes");
    }
}
class GroceryItems extends Amazon {
    order() {
        console.log("Ordering Grocery Items");
    }
}
class Footwear extends Amazon {
    order() {
        console.log("Ordering Footwear");
    }
}
class User {
    buy(item) {
        item.order();
    }
}
let user = new User();
let c1 = new Clothes();
let g1 = new GroceryItems();
let f1 = new Footwear();
// Calling methods
user.buy(c1);
user.buy(g1);
user.buy(f1);
