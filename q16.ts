interface InventoryManagement{
    addProduct():void
    removeProduct():void
}

abstract class Store implements InventoryManagement{
    addProduct(): void {
    }

    removeProduct(): void {
        
    }

    abstract getStoreType():void
}

class OnlineStore extends Store{
    getStoreType(): void {
        console.log("Online");
    }
    addProduct(): void {
        console.log("Product added");
    }

    removeProduct(): void {
        console.log("Product removed");
        
    }
}

const o = new OnlineStore()
o.addProduct()
o.getStoreType()
o.removeProduct()