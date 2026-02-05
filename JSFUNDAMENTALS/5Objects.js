let obj = {
    name : "john",
    age: 23,
    dept : "QA Automation",
    experience : 3,
    gender : "male"
}

console.log(obj);
for (let key in obj){
    console.log(key);
}

let keys = Object.keys(obj);
console.log(keys);

let values = Object.values(obj);
console.log(values);

let entries = Object.entries(obj);
console.log(entries);