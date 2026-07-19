let prices=[77,55,88,10]
const double = function(prices){
    const p = prices.map((prices)=>{
        return prices*2
    })

    return p
}

console.log(double(prices));
