abstract class product{
       name:string;
       brand:string;
       price:number;
    constructor(name:string,brand:string,price:number){
        this.name=name;
        this.brand=brand;
        this.price=price;
    }
    abstract getprodetails():any[];
    applydiscount(percentage:number):number{
        return this.price - this.price / percentage;
    }
}

class ecommerce extends product{
    getprodetails(): any[] {
        return [this.name,this.brand,this.price];
    }
}

let newEcommerce = new ecommerce("Shirt","Levis",2000);
console.log(newEcommerce.getprodetails());
console.log("Price after discount:", newEcommerce.applydiscount(10));