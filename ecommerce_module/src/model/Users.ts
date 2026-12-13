import { UserType } from "../types/UserType.js";


export class User{
    private UserDetails:UserType;
    
    constructor(UserDetails:UserType){
        this.UserDetails=UserDetails;
    }
    public getUser():UserType{
        return this.UserDetails;
    }
}
export function callUser(details:UserType){
    let u1=new User(details);
    return u1.getUser();
}