let stddetails={
    name:"atul",
    fees:5740,
    isActive:true,
    skills:["database integration","ui/ux designing","api integration"],
    address:{
        city:"gudiavda",
        zipcode:521301,
        state:"ap",
    },
    phoneno:null,
    actions:function(){
        console.log("playing games");
    }
}
console.log(stddetails.name);
console.log(stddetails.skills[1]);
console.log(stddetails.address.city);
stddetails.actions()

//updating details
stddetails.name="phani"
console.log(stddetails);

//deleting fields
delete stddetails.phoneno;
console.log(stddetails);