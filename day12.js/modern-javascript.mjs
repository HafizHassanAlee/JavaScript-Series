// Day 12 — Modern JavaScript
// Run with: node day12.js/modern-javascript.mjs

import TAX_RATE, { calculateTotal, formatName } from "./helpers.mjs";

// 1. Arrow functions
const greet = (name) => `Hello, ${name}!`;
const square = number => number * number;
console.log(greet("Hassan"));
console.log("Square:", square(5));

// 2. Destructuring objects
const student = {
    name: "Hassan",
    age: 18,
    department: "Computer Science",
    city: "Lahore"
};

const { name, department, city = "Not provided" } = student;
console.log(name, department, city);

// 3. Destructuring arrays
const scores = [85, 92, 78];
const [firstScore, secondScore, thirdScore] = scores;
console.log("Scores:", firstScore, secondScore, thirdScore);

// 4. Rest syntax collects remaining values into an array.
const [topScore, ...otherScores] = scores;
console.log("Top score:", topScore);
console.log("Other scores:", otherScores);

// 5. Spread syntax copies and combines arrays/objects.
const moreScores = [...scores, 95];
const updatedStudent = { ...student, semester: 2 };
console.log(moreScores);
console.log(updatedStudent);

// 6. Import named and default exports from helpers.mjs.
const fullName = formatName("Hassan", "Ali");
const subtotal = calculateTotal(1500, 2);
const totalWithTax = subtotal + subtotal * TAX_RATE;

console.log("Full name:", fullName);
console.log("Subtotal:", subtotal);
console.log("Total with tax:", totalWithTax);
