//Iris Nahara B. Juluat | DMMMSU | 2026-2027
// Task 1: Calculate the Total Cost of Items

let item1 = 25;
let item2 = 30;
let item3 = 35;

let totalCost = item1 + item2 + item3;
console.log("The total cost of the items is $" + totalCost);

// Task 2: Calculate the Average of Three Numbers

let num1 = 25;
let num2 = 30;
let num3 = 35;

let avgThings = (num1 + num2 + num3) / 3;
console.log("The average is: " + avgThings);

// Task 3: Odd or Even Checker

let num = 20;
let remainder = num % 2;

if (remainder == 0) {
    console.log(num + " is an even number");
} else {
    console.log(num + " is an odd number");
}

// Task 4: Calculate Discounts

let price = 100;
let discount = 20;
let discountedAmount = (price * discount) / 100;
let discountedPrice = price - discountedAmount;

console.log("The discounted price is: " + "$" + discountedPrice);

// Bonus Task (Optional): Reverse Percentage Calculation

let finalPrice = 80;
let discountAmount = 20;
let originalPrice = finalPrice / (1 - discountAmount / 100);

console.log("The original price before the discount was: $" + originalPrice);
