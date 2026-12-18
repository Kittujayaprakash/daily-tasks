
function role(role:string){
    return function (target:Function){
        console.log("class:",target);
        console.log("required role",role);

    }
}
@role("admin")
export class admindashboard{
    display(){
        console.log("welcome to admin dashboard");
    }
}
@role("User")
export class Userdashboard{
    display(){
        console.log("welcome to user dashboard");
    }
}