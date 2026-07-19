class Order{
    customerName;
    orderID;
    totalAmount

   constructor(customerName,
    orderID,
    totalAmount){
        this.customerName=customerName
        this.orderID=orderID
        this.totalAmount=totalAmount
        
    }

    displayInfo() {
        console.log("productName: "+this.customerName+ " productID: "+this.orderID + " price: "+this.totalAmount);
        
    }
}

const p = new Order("Prem",199,"199")
p.displayInfo()