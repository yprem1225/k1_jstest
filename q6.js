function validity(age){
    return new Promise((resolve,reject)=>{
        if(age>18){
            return resolve("VALID AGE")
        }else{
            return reject ("Invalid age")
        }
    })

}

validity(155).then((result)=>{
    console.log(result);   
}).catch((err)=>{
    console.log(err);
    
})