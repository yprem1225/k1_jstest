"use strict";
class User {
}
class Customer extends User {
    getRole() {
        console.log("Customer");
    }
    getDetails(name) {
        return name;
    }
}
class Seller extends User {
    getRole() {
        console.log("Seller");
    }
    getDetails(name) {
        return name;
    }
}
const p = new Customer();
console.log(p.getDetails("prem"));
console.log(p.getRole());
console.log("hellon");
p.getRole();
const s = new Seller();
s.getDetails("hh");
console.log(s.getRole());
