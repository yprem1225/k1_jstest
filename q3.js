function meth1(){
    const pi = 3.14
    console.log(pi);

    pi=55
}

function meth2(){
    meth1()
}

function meth3(){
    try{
        meth2()
    }catch(err){
        console.log(err.name+" "+err.message);
    }
}

meth3()