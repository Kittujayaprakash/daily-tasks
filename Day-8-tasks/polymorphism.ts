
class Amazon {

    order(): void {
        console.log("Ordering products from Amazon");
    }
}


class Clothes extends Amazon {

    order(): void {
        console.log("Ordering Clothes");
    }
}

class GroceryItems extends Amazon {

    order(): void {
        console.log("Ordering Grocery Items");
    }
}

class Footwear extends Amazon {

    order(): void {
        console.log("Ordering Footwear");
    }
}

class User {

    buy(item: Amazon): void {
        item.order();
    }
}

let user = new User();

let c1 = new Clothes();
let g1 = new GroceryItems();
let f1 = new Footwear();

user.buy(c1);
user.buy(g1);
user.buy(f1);
