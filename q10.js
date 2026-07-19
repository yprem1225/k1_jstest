class Customer{
    customerName;
    customerId;
    email;
    address;

   constructor(customerName,
    customerId,
    email,address){
        this.customerName=customerName
        this.customerId=customerId
        this.email=email
        this.address=address
        
    }

    displayInfo() {
        console.log("customername: "+this.customerName+ " customerid: "+this.customerId + " email: "+this.email+" address:"+this.address);
        
    }
}

const p = new Customer("Prem",199,"yprem@gmail.com","mumbai")
p.displayInfo()