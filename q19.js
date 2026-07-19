const products=[
    {name:"tv",price:19000},
    {name:"mobile",price:190},
    {name:"ac",price:199}
]

function total(products){
    const p = products.reduce((sum,products)=>{
        return sum+=products.price
    },0)

    return p;
}

console.log(total(products));
