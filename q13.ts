abstract class User {
    abstract getDetails(name:String):String

    abstract getRole():void
}

class Customer extends User{
    getRole(): void {
        console.log("Customer");
        
    }
    getDetails(name:String): String {
        return name;
    }
}

class Seller extends User{
    getRole(): void {
        console.log("Seller");
        
    }
    getDetails(name: String): String {
        return name
    }
}
const p = new Customer()
console.log(p.getDetails("prem"));

console.log(p.getRole());
console.log("hellon");
p.getRole()

const s = new Seller()
s.getDetails("hh")
console.log(s.getRole());






