function identity<T>(value: T): T {
    return value;
}

console.log(identity<string>("Apple"));   
console.log(identity<number>(1));       
console.log(identity<String>("Electronics"));     