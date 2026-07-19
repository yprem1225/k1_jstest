interface OrderTracking{
    trackOrder():void
}

class Customer implements OrderTracking{
    trackOrder(): void {
        console.log("oRDER REACHED");
    }
}

const c = new Customer()
c.trackOrder()
