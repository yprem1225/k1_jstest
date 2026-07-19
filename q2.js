//throw

function Validity(age){
    if(age<18){
        throw new Error("Invalid Age");
    }else{
        console.log("Valid age");
        
    }

    
}

try{
    Validity(5)

}catch(err){
    console.log(err.name+" "+err.message);
    
}