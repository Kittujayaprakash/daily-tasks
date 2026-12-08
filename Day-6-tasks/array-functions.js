const originalprices=[450,20,45,30,65]
let updatedprices =originalprices.map((prices) =>{
    return prices+150
})
console.log(updatedprices);

let filteredprices=updatedprices.filter((prices) =>{
    return prices>50&&prices<450
})
console.log(filteredprices);

let totalprice=filteredprices.reduce((x,y)=>{
    return x+y;
})
console.log(totalprice);