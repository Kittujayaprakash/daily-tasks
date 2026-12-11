
function addition<m,n,o>(a: m, b: n, c: o):m{
        console.log(typeof a);
        return a;
}
console.log(addition<number, string, boolean>(10, "Hello", true));
console.log(addition<boolean,null,undefined>(true, null, undefined));


//generics in arrays
function arrays<T>(arr:T[]):T[]{
    return arr;
}
console.log(arrays<number>([10,20,30,40]));
console.log(arrays<any>([10,true,{name:"teja"},"typescript"]));


//generics in classes
class list<T> {
    data: T;
    list:T[];
    constructor(data:T) {
        this.list = [];
        this.data = data;
    }

    public pushelement(data:T){
        this.list.push(data);
    }
    getelements():T[] {
        return this.list;
    }
}
let l2:list<number>=new list<number>(10);
l2.
