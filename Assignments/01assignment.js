//Exercise 1: Personal Information (5 points)
let nameOfPerson = 'abhiram';
let age = 21;
let isStudent = true;
let favLanguage = 'java';
let experience = 2;

console.log("Name:",nameOfPerson);
console.log("Age:",age);
console.log("Is Student:",isStudent);
console.log("Favourite Language:",favLanguage);
console.log("Expereince:",experience);

//Exercise 2: Type Checking (5 points)
// A string
// A number
// A boolean
// An array
// An object
// undefined
// null

let str = "hhello";
let num = 45;
let isRu = true;
let arr = [1,2,3,4,5];
let obj = {'hi':'hiii'};
let und;
let nn = null;
console.log(typeof(str));
console.log(typeof(num));
console.log(typeof(isRu));
console.log(typeof(arr));
console.log(typeof(obj));
console.log(typeof(und));
console.log(typeof(nn));

// Exercise 3: Type Conversion (5 points)
// Write code to convert:

// String "123" to number
// Number 456 to string
// String "true" to boolean
// Number 0 to boolean
// Empty string to boolean
// Display original value, converted value, and their types.

let nstr = '123';
console.log(typeof(nstr));
console.log(typeof(Number(nstr)));
let bool = true;
console.log(typeof(bool));
console.log(typeof(bool.toString()));

// Exercise 4: Variable Naming (5 points)
// Fix the following variable names to follow JavaScript naming conventions:

// let my-name = "John";
// let 123number = 123;
let FirstName = "Jane";
// let user name = "Bob";
let _private_var = "secret";

// Exercise 5: Basic Calculator (10 points)
// Create variables for two numbers and perform all arithmetic operations:

// Addition
// Subtraction
// Multiplication
// Division
// Modulus (remainder)
// Exponentiation (power)
// Display results in a formatted way.

let num1 = 12;
let num2 = 7;

console.log(`Addition: ${num1} + ${num2} = ${num1+num2}`);
console.log(`Subtraction: ${num1} - ${num2} = ${num1-num2}`);
console.log(`Multiplication: ${num1} * ${num2} = ${num1*num2}`);
console.log(`Division: ${num1} / ${num2} = ${num1/num2}`);
console.log(`Modulus: ${num1} % ${num2} = ${num1%num2}`);
console.log(`Exponential: ${num1} ** ${num2} = ${num1**num2}`);

// Exercise 6: Temperature Converter (10 points)
// Write code to convert:
// Celsius to Fahrenheit: F = (C × 9/5) + 32
// Fahrenheit to Celsius: C = (F - 32) × 5/9
// Test with:
// 0°C
// 100°C
// 32°F
// 212°F

function cToF(c){
    console.log((c* (9/5))+32);
}
function fToC(f){
    console.log((f-32)* (5/9));
}
cToF(0);
cToF(100);
fToC(32);
fToC(212);

//Exercise 7: Age Verification (10 points)
let currAge = 34;
if(currAge==18){
    console.log("Exactly 18");
}else if(currAge>18){
    console.log('Greater than 18');
}else{
    console.log('Lesser than 18');
}

//Exercise 8: Password Strength Checker (10 points)

function hasUppercase(str) {
  return /[A-Z]/.test(str);
}

function hasNumber(str) {
  return /\d/.test(str);
}

function hasSpecialChar(str) {
  const specialChars = /[`!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?~]/;
  return specialChars.test(str);
}

let passW = 'Password@';
let passLength = passW.length;
if(passLength<8){
    console.log("Weak");
}else if(passLength>8 && hasUppercase(passW) && hasNumber(passW) && hasSpecialChar(passW)){
    console.log("Strong");
}else{
    console.log("Medium");
}

let correctUsername = "admin";
let correctPassword = "pass123";
let currUsername = "admn";
let currPassword = "pass12";
if(correctPassword==currPassword && currUsername==correctUsername){
    console.log("Vald Credentials");
}else if(correctPassword==currPassword || currUsername==correctUsername){
    console.log("Either Username or Password is wrong");
}else{
    console.log("both username and password are wrong");
}

// Exercise 10: Counter Operations (7 points)
// Create a counter variable starting at 10. Use assignment operators to:

// Add 5
// Subtract 3
// Multiply by 2
// Divide by 4
// Find remainder when divided by 3
// Raise to power 2
// Print the counter value after each operation.

let counterVar = 10;
counterVar += 5;
console.log(counterVar);
counterVar -= 3;
console.log(counterVar);
counterVar *= 2;
console.log(counterVar);
counterVar /= 4;
console.log(counterVar);
counterVar %= 3;
console.log(counterVar);
counterVar **=2;
console.log(counterVar);

// Exercise 11: Shopping Cart Total (8 points)
// Create a variable for cart total starting at 0. Use += to add:

// Item 1: $29.99
// Item 2: $15.50
// Item 3: $8.75
// Apply discount: -= $5.00
// Add tax (multiply by 1.08)
// Print the total after each step.

let cart = 0;
cart+=29.99;
console.log(cart);
cart+=15.5;
console.log(cart);
cart+=8.75;
console.log(cart);
cart-=5;
console.log(cart);
cart*=1.08;
console.log(cart);

//Exercise 12: Grade Evaluator (7 points)
let marks = 34;
let grade = marks >=75 ? 'excellent' : marks>=50 ? 'pass' :'fail';
console.log(grade);

//Exercise 13: Ticket Price Calculator (8 points)
let audienceAge = 13;
let isWeekend = true;
let ticketPrice = audienceAge < 12 ? (isWeekend ? 7 : 5) : (audienceAge >= 12 && audienceAge < 65 ? (isWeekend ? 15 : 10) : (isWeekend ? 8 : 6));
console.log(ticketPrice);