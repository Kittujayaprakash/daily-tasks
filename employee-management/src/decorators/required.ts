const requiredproperties=new WeakMap<object, string[]>();
export function required(
    target:any,
    propertykey:string):void{
        const properties =requiredproperties.get(target)||[];
        properties.push(propertykey);
        requiredproperties.set(target,properties);

    }
    export function validaterequired(instance:object):void{
        const prototype =Object.getPrototypeOf(instance);
        const properties =requiredproperties.get(prototype)||[];
        for(const property of properties){
            const value=(instance as any)[property];
            if(
                value === undefined||
                value ===null||
                (typeof value ==="string"&&value.trim() === "")||
                (typeof value === "number"&& value<=0)
            ){
                throw new Error(
                    property +"is required and must have a valid value"
                );
            }
        }
        console.log("required property validation successful");
    }

