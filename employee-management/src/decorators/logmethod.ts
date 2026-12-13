export function logmethod(
    target:any,
    propertykey:string,
    descriptor:PropertyDescriptor):PropertyDescriptor{
        const originalmethod=descriptor.value;
        descriptor.value=function(...args:any[]){
            console.log("--------------------------");
            console.log("method executed:",propertykey);

            const result=originalmethod.apply(this,args);
            console.log("method execution completed");
            return result;
        };
        return descriptor;

    }
