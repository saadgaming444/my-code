

// Q1: Take 2 numbers from user and display sum,
//     subtraction, multiplication and division

var num1 = parseFloat(prompt("Enter first number:"));
var num2 = parseFloat(prompt("Enter second number:"));

console.log("~ Ans.1: ");
console.log("Sum: " + (num1 + num2));
console.log("Subtraction: " + (num1 - num2));
console.log("Multiplication: " + (num1 * num2));

if (num2 !== 0) {
  console.log("Division: " + (num1 / num2));
} else {
  console.log("Division: Error");
}


// Q2: Check if a number is even or odd

var number = parseInt(prompt("Enter a number to check Even or Odd:"));

console.log(" ~ Ans.2:");
if (number % 2 === 0) {
  console.log(number + " is Even");
} 
else {
  console.log(number + " is Odd");
}


// Q3: Take age from user and check if they are
//     eligible to vote (18+)

var age = parseInt(prompt("Enter your age:"));

console.log(" ~ Ans.3:");
if (age >= 18) {
  console.log("You are eligible to vote!");
}
 else {
  console.log("You are not eligible to vote yet.");
}


// Q4: Create an array of 5 numbers and calculate
//     their total sum using a loop

var numbers = [10, 20, 30, 40, 50];
var sum = 0;

console.log("--- Q4: Array Sum ---");

for (var i = 0; i < numbers.length; i++) {
  sum = sum + numbers[i];
}

console.log("Numbers: " + numbers);
console.log("Total Sum: " + sum);


// Q5: Take a string from user and check if it
//     is a palindrome or not

var str = prompt("Enter a word to check if it is a palindrome:").toLowerCase();
var reversed = str.split("").reverse().join("");

console.log("--- Q5: Palindrome Check ---");
if (str === reversed) {
  console.log(str + " is a Palindrome!");
}
 else {
  console.log(str + " is NOT a Palindrome.");
}


// Q6: Create a function that returns the largest
//     number among 3 numbers

function findLargest(a, b, c) {
  if (a >= b && a >= c) {
    return a;
  } else if (b >= a && b >= c) {
    return b;
  } else {
    return c;
  }
}

console.log("--- Ans6: Largest Number");
console.log("Numbers: 45, 20 , 50");
console.log("Largest: " + findLargest(45, 20 , 50));


// Q7: Print only even numbers from 1 to 20 using a loop

console.log("~ Ans7: Even Numbers from 1 to 20 ");
for (var i = 1; i <= 20; i++) {
  if (i % 2 === 0) {
    console.log(i);
  }
}


// Q8: Calculate the factorial of any number

function factorial(n) {
  if (n === 0 || n === 1) { 
    return 1;
    }
  var result = 1;
  for (var i = 2; i <= n; i++) {
    result = result * i;
  }
  return result;
}

var factNum = parseInt(prompt("Enter a number to find its factorial:"));

console.log("--- Q8: Factorial");
console.log(factNum + "! = " + factorial(factNum));


// Q9: Store 5 names in an array and print them
//     in reverse order

var names = ["Ali", "Sara", "Ahmed", "Fatima", "Usman"];

console.log("--- Ans9: Names in Reverse Order ");
for (var i = names.length - 1; i >= 0; i--) {
  console.log(names[i]);
}


// Q10: Take a password from user and check if it
//      is Weak(less than 8 chars) or Strong

var password = prompt("Enter your password:");

console.log("-- Ans.10: Password Checker :");
if (password.length < 8) {
  console.log("Your Password is Weak ! Add more...");
} else {
  console.log("Strong Password");
}
