"use strict";
class product {
    name;
    brand;
    price;
    constructor(name, brand, price) {
        this.name = name;
        this.brand = brand;
        this.price = price;
    }
    applydiscount(percentage) {
        return this.price - this.price / percentage;
    }
}
class ecommerce extends product {
    getprodetails() {
        return [this.name, this.brand, this.price];
    }
}
let newEcommerce = new ecommerce("Shirt", "Levis", 2000);
console.log(newEcommerce.getprodetails());
console.log("Price after discount:", newEcommerce.applydiscount(10));
