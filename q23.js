const products=[
    {name:"tv", available:"In stock"},
    {name:"mobile", available:"not instock"},
    {name:"ac", available:"In stock"}
]

function filterAvailable(products){
    const p = products.filter((products)=>{
        return products.available == "In stock";
    })

    return p
}

console.log(filterAvailable(products));
