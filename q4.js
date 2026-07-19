class Product{
    productName;
    productID;
    price;
    category;

   constructor(productName,
    productID,
    price,
    category){
        this.productName=productName
        this.productID=productID
        this.price=price
        this.category=category
    }

    displayInfo() {
        console.log("productName: "+this.productName+ " productID: "+this.productID + " price: "+this.price+ " category: "+this.category);
        
    }
}

const p = new Product("tv",1,100,"haha");
p.displayInfo()