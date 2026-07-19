"use strict";
class Store {
    addProduct() {
    }
    removeProduct() {
    }
}
class OnlineStore extends Store {
    getStoreType() {
        console.log("Online");
    }
    addProduct() {
        console.log("Product added");
    }
    removeProduct() {
        console.log("Product removed");
    }
}
const o = new OnlineStore();
o.addProduct();
o.getStoreType();
o.removeProduct();
