
// Single-line comment: Displaying 5 meaningful console messages
console.log("1. Starting initialization of Dipesh's student portal...");
console.log("2. Loading user profile and student information form.");
console.log("3. Connecting external stylesheet and interactive scripts.");
console.log("4. System check complete: All modules operational.");
console.log("5. Welcome message ready to deploy!");

// Single-line comment: Pop up an alert message
alert("This is very useful portal!");

console.log("Total Score Calculation: " + totalScore);
console.log("Average Score Calculation: " + averageScore);// Requirement 2: First comment - Welcoming users to Dipesh's portal
console.log("Welcome to Dipesh Shrestha's Student Portal!");

// Requirement 3: Second comment - System status log
console.log("System Status: All student information modules loaded successfully.");
console.log("User Access Level: Standard Student Account");

// Requirement 4: One simple alert message
alert("Hello! Welcome to Dipesh's Student Portal.");

// Requirement 5: At least one calculation in the console
let totalCredits = 15;
let completedCredits = 9;
let remainingCredits = totalCredits - completedCredits;

console.log("Calculation - Remaining Credits Needed: " + remainingCredits);
// Change page background and text color automatically
document.body.style.backgroundColor = "#f0f8ff"; // Light blue background
document.body.style.color = "#1a237e";           // Dark navy text
// Make every H2 heading change color and grow when clicked
// Create and add a live timestamp at the bottom of the webpage
const timeBanner = document.createElement("p");
timeBanner.textContent = "Page loaded on: " + new Date().toLocaleString();
timeBanner.style.fontWeight = "bold";
timeBanner.style.padding = "10px";
timeBanner.style.backgroundColor = "#d1e7dd";
document.body.appendChild(timeBanner);
// Challenge: Calculate a total using a price and quantity
let itemPrice = 650; // e.g., price in Yen
let quantity = 4;    // number of items
let totalCost = itemPrice * quantity;

console.log("Item Price: " + itemPrice + " Yen");
console.log("Quantity: " + quantity);
console.log("Total Cost Calculation: " + totalCost + " Yen");
const studentNames = ["Ram", "Hari"];

console.log(studentNames);
for (let i = 0; i < studentNames.length; i++) {
  console.log("Student:", studentNames[i]);
}
