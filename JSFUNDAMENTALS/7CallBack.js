function calculate(x,y,operation){
    return operation(x,y);
}
console.log(calculate(2,9,function(a,b) {return a*b}));
console.log(calculate(3,67,(a,b) => a-b));