//q17 and q18

const products=[
    {name:"tv",price:19000},
    {name:"mobile",price:190},
    {name:"ac",price:199}
]

function filterProducts(products){
    const p = products.filter((products)=>{
        return products.price>200
    })

    return p
}

function findMostExpensiveProduct(products){
    const max = 0
    const m = products.reduce((products)=>{
        return products.price>max
            
        
    })

    return m
    
}



console.log(filterProducts(products));
console.log(findMostExpensiveProduct(products));

