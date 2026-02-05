function initCount(){
    let x = 0;
    return function demo(){
        return ++x;
    }
}

let orangeCount = initCount();
console.log(orangeCount());
console.log(orangeCount());
let appleCount = initCount();
console.log(appleCount());
console.log(orangeCount());