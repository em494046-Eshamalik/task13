// Grocery Bill Calculator

// Step 1: Ask number of items
let numberOfItems = Number(prompt("Enter number of items:"));

// Step 2: Initialize billAmount
let billAmount = 0;

// Step 3: Loop to get price of each item
for (let i = 1; i <= numberOfItems; i++) {
    let price = Number(prompt("Enter price of item " + i + ":"));
    billAmount += price;
}

// Step 4: Function to calculate final bill
function calculateBill(amount) {
    let finalAmount;

    if (amount > 5000) {
        let discount = amount * 0.10; // 10% discount
        finalAmount = amount - discount;
    } else {
        finalAmount = amount;
    }

    return finalAmount;
}

// Step 5: Get final bill
let finalBill = calculateBill(billAmount);

// Step 6: Print results
console.log("Total Bill: " + billAmount);
console.log("Final Bill after Discount: " + finalBill);

// Optional: Show on screen
alert("Total Bill: " + billAmount + "\nFinal Bill after Discount: " + finalBill);
// Student Result System
// Step 1: Get student name
let studentName = prompt("Enter student name:");

// Step 2: Initialize total
let total = 0;

// Step 3: Loop for 5 subjects
for (let i = 1; i <= 5; i++) {
    let marks = Number(prompt("Enter marks for subject " + i + ":"));
    total += marks;
}

// Step 4: Calculate average
let average = total / 5;

// Step 5: Function to calculate grade
function calculateGrade(avg) {
    let grade;

    if (avg >= 80) {
        grade = "A";
    } else if (avg >= 60) {
        grade = "B";
    } else if (avg >= 40) {
        grade = "C";
    } else {
        grade = "Fail";
    }

    return grade;
}

// Step 6: Get grade
let grade = calculateGrade(average);

// Step 7: Print result
console.log("Student Name: " + studentName);
console.log("Total Marks: " + total);
console.log("Average Marks: " + average);
console.log("Grade: " + grade);

// Optional display
alert(
    "Student Name: " + studentName +
    "\nTotal Marks: " + total +
    "\nAverage Marks: " + average +
    "\nGrade: " + grade
);
// ATM Withdrawal System

// Step 1: Initial balance
let balance = 10000;

// Step 2: Function to withdraw money
function withdrawMoney(amount) {
    if (amount > balance) {
        return "Insufficient balance";
    } else {
        balance -= amount; // subtract amount
        return "Withdrawal successful";
    }
}

// Step 3: Allow 3 attempts
for (let i = 1; i <= 3; i++) {

    let withdrawAmount = Number(prompt("Enter amount to withdraw (Attempt " + i + "):"));

    let result = withdrawMoney(withdrawAmount);

    console.log(result);

    if (result === "Withdrawal successful") {
        break; // stop loop if success
    }
}

// Step 4: Print remaining balance
console.log("Remaining Balance: " + balance);

// Optional display
alert("Remaining Balance: " + balance);
// Restaurant Order System

// Step 1: Menu prices
let burgerPrice = 500;
let pizzaPrice = 1200;
let drinkPrice = 200;

// Step 2: Ask user for item
let item = prompt("Enter item (Burger / Pizza / Drink):")

// Step 3: Ask quantity
let quantity = Number(prompt("Enter quantity:"));

// Step 4: Function to calculate order
function calculateOrder(itemName, qty) {
    let price = 0;

    if (itemName === "burger") {
        price = burgerPrice * qty;
    } else if (itemName === "pizza") {
        price = pizzaPrice * qty;
    } else if (itemName === "drink") {
        price = drinkPrice * qty;
    } else {
        return "Invalid item selected";
    }

    // Apply discount if bill > 2000
    if (price > 2000) {
        let discount = price * 0.15;
        price = price - discount;
    }

    return price;
}

// Step 5: Get final bill
let fnalBill = calculateOrder(item, quantity);

// Step 6: Print result
console.log("Fnal Bill: " + fnalBill);

// Optional display
alert("Fnal Bill: " + fnalBill);
// Employee Salary Calculator

// Step 1: Hourly rate
let hourlyRate = 500;

// Step 2: Function to calculate salary
function calculateSalary(hours) {
    let salary;

    if (hours > 40) {
        let overtimeHours = hours - 40;
        let overtimePay = overtimeHours * (hourlyRate * 1.5);
        salary = (40 * hourlyRate) + overtimePay;
    } else {
        salary = hours * hourlyRate;
    }

    return salary;
}

// Step 3: Loop for 3 employees
for (let i = 1; i <= 3; i++) {

    let employeeName = prompt("Enter employee " + i + " name:");
    let hoursWorked = Number(prompt("Enter hours worked:"));

    let finalSalary = calculateSalary(hoursWorked);

    // Step 4: Print result
    console.log("Employee Name: " + employeeName);
    console.log("Final Salary: " + finalSalary);

    // Optional display
    alert("Employee: " + employeeName + "\nSalary: " + finalSalary);
}
