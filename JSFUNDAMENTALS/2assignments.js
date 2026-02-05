//write a code to find number is prime or not

const n = 9;
for(i=1;i<=n/2;i++){
    if(n%i == 0 && i!=1){
        console.log("not prime");
        break;
    }
} 

//factorial
let f = 50;
let res = 1;
while(f>0){
   res = f*res;
   f--;
}
console.log(res);

//factors;
let num = 24;
factors = 1;
while(factors<=num){
    if(num%factors == 0){
        console.log(factors);
    }
    factors++;
}

let amount = 9876;
let denominations = [2000,500,200,100,50,10,5,2,1];
let denVar = 0;
let resultanttNotes = 0;
while(amount >0){
    if(amount >= denominations[denVar]){
        resultanttNotes += amount / denominations[denVar];
    }
    amount = amount % denominations[denVar];
    denVar++;
}
console.log(resultanttNotes);