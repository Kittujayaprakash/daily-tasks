const funexample=function(){
    console.log("hi phani")

}
funexample()
funexample()

//function with parameter:when ever we want to give input to the function then 
 //go with function with parameter 

 let addition=function(a,b){
    console.log(a+b);
 }
 addition(10,20);

 //normal function
 function display(x,y,z){
    console.log("hi phani");
    console.log(x,y,z);
    return{
        Name:x,Role:y,Salary:z
    }
 }






//immediate function
(function(username,password){
    console.log(username);
    console.log(password);
    return username+password;
})("reddy@123","admin@123")

//arrow function

let arrowfunction=(n,m)=>{
    let num=10;
    console.log(num);
    console.log(n,m);
    console.log("hi phani");
}
arrowfunction(true,"laptop")

//nested function
function outerfun(){
    console.log("this is whta");
    function innerfun(){
        console.log("bye");
    }
    innerfun()
}
outerfun();

//higher order function
function login(){
    console.log("basha");
}
function register(){
    console.log("regist");
}
function homepage(signup,signin){
    console.log("home");

}
homepage(register(),login())//register() and login() are callback functions,homepage() is higher order function

//callback function
/*function display(getempdetails){
    console.log(getempdetails);
    return getempdetails;
}
let result=display(function(){
    console.log("{name:'vivek',role:'developer',salary:5000}");
})
result()*/

//generator function
function* generatorfun(){
    yield a=10;
    yield b=20;
    console.log("this is generator function ");
    yield c=40;
}
let result=generatorfun()
console.log(result.next().value);
console.log(result.next().value);
console.log(result.next().value);
console.log(result.next());