export function logclass(target: Function):void{
    console.log("=======================");
    console.log("class decorator executed");
    console.log("class name:",target.name);
    console.log("=====================");

} 