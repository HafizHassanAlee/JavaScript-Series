# 🚀 JavaScript Series — Learn Daily. Build Consistently.

<p align="center">
  <img src="https://img.shields.io/badge/Language-JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" />
  <img src="https://img.shields.io/badge/Runtime-Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" />
  <img src="https://img.shields.io/badge/Progress-Daily%20Learning-2563EB?style=for-the-badge" />
  <img src="https://img.shields.io/badge/Approach-Learn%20%7C%20Practice%20%7C%20Build-orange?style=for-the-badge" />
</p>

<p align="center">
  <b>A practical record of my JavaScript journey — from fundamentals to real-world problem solving.</b>
</p>

---

## 📌 About This Repository

Welcome to my **JavaScript Series**!

This repository documents my day-by-day journey of learning JavaScript. I use it to save my practice code, understand programming concepts, solve exercises, and build practical projects as my skills improve.

My learning approach is simple:

- 📚 Learn concepts step by step.
- 💻 Write the code myself and practise consistently.
- 🧠 Solve problems to strengthen logical thinking.
- 🛠️ Apply what I learn in practical projects.
- 📈 Track my progress through Git and GitHub.

This is an actively growing repository. Topics, exercises, and projects will be added as I continue learning.

## 🗺️ Learning Roadmap

| Day | Topics | Practice / Project |
|---|---|---|
| Day 01 | JavaScript fundamentals, variables, data types, operators and console | Basic JavaScript exercises |
| Day 02 | Conditional statements, if/else, loops and basic functions | Smart Examination System |
| Day 03 | Functions, arrow functions and return values | Student Result Management System |
| Day 04 | Arrays, indexing, loops and array operations | Personal Expense Tracker |
| Day 05 | JavaScript objects, properties and object operations | World Flags Manager |
| Day 06 | Nested objects, accessing nested properties, adding/updating/deleting properties, object methods and object loops | Cinema Booking System development |
| Day 07 | Object methods: `Object.keys()`, `Object.values()`, `Object.entries()`, adding/updating/deleting properties, and iterating with `for...in` | Student Profile Manager |
| Day 08 | Arrays of objects, accessing and updating object properties inside arrays, searching records, loops, functions, conditions, and array methods | Student Records Management System |
| Day 09 | Array methods (`forEach()`, `filter()`, `find()`, `map()`), callback functions, array iteration, adding objects with `push()`, updating object properties, loops, input validation and menu-driven programs | Product Inventory System |
| Day 10 | JavaScript array methods: `find()`, `filter()`, `map()`, `some()` and `every()` | Inventory Analyzer |
| Day 11 | Practice with array methods, callback parameters, searching products, checking conditions, and chaining `filter()` with `map()` | Array Methods Exercises |
| Day 12 | Modern JavaScript: arrow functions, object and array destructuring, default values, rest and spread syntax, ES modules (`import` / `export`) | Modern JavaScript Practice |

> **Learning in progress:** This roadmap will be updated as new lessons and projects are completed.

## 🛠️ Projects & Practical Applications

I believe programming becomes clearer when concepts are applied to practical problems. These projects are developed alongside my daily learning.

### 0.4. 📦 Product Inventory System — Day 09

A menu-driven, console-based inventory management application built with an array of product objects. The program lets a user inspect products, search the inventory, calculate stock value, and manage product records.

**Features implemented:**
- Display all products using `forEach()`.
- Display only products that are currently in stock using `filter()`.
- Search for a product by name using `find()` (case-insensitive).
- Display products with a price greater than Rs. 5,000 using `filter()`.
- Create and display a separate array of product names using `map()`.
- Calculate the total inventory value by multiplying each product's price by its stock quantity.
- Add a new product to the inventory using `push()`.
- Find a product and update its stock quantity.
- Validate product names, prices and stock values before adding or updating records.
- Navigate all operations through a repeating menu using `while` and `switch`.

**Concepts practised:** Arrays of objects, callback parameters, arrow functions, `forEach()`, `filter()`, `find()`, `map()`, `push()`, object property updates, loops, functions, conditions, `Number()`, `isNaN()`, string methods, and input validation.

**Source files:**
- [FSP-Product-Inventory.js](day9.js/FSP-Product-Inventory.js) — complete inventory application.
- [array-methods.js](day9.js/array-methods.js) — additional practice with `map()`, `filter()`, and `find()`.

### 0.5. 📦 Inventory Analyzer — Day 10

A small product inventory analysis exercise using an array of product objects. It demonstrates how JavaScript array methods can search, filter, transform, and check product data.

**Features implemented:**
- Find a product by its ID using `find()`.
- Get products that have stock available using `filter()`.
- Create a new array containing product names using `map()`.
- Check whether any product is out of stock using `some()`.
- Check whether every product costs more than 1,000 using `every()`.

**Concepts practised:** Arrays of objects, callback functions, arrow functions, conditions, and the `find()`, `filter()`, `map()`, `some()`, and `every()` array methods.

**Source:** [inventory-analyzer.js](day10.js/inventory-analyzer.js)

### 0.6. 🧪 Array Methods Exercises — Day 11

A focused practice file to strengthen understanding of JavaScript array methods using product data.

**Exercises completed:**
- Find the product whose ID is 3.
- Create a new array containing product names.
- Check whether at least one product costs less than 2,000.
- Check whether every product costs more than 1,000.
- Filter products costing more than 2,000 and then map the result to product names.

**Concepts practised:** Callback parameters, arrow functions, return values, boolean results, `find()`, `some()`, `every()`, `filter()`, `map()`, and method chaining.

**Source:** [array-methods.js](day11.js/array-methods.js)

### 0.7. ⚡ Modern JavaScript — Day 12

A practical introduction to modern JavaScript syntax and reusable code with ES modules.

**Topics practised:**
- Write concise arrow functions, including single-parameter and multi-parameter forms.
- Extract values from objects and arrays using destructuring.
- Use default values while destructuring.
- Collect remaining array values with rest syntax (`...`).
- Copy and combine arrays and objects with spread syntax (`...`).
- Export reusable functions and constants from a module.
- Import named and default exports into another file.

**Source files:**
- [modern-javascript.mjs](day12.js/modern-javascript.mjs) — main practice file.
- [helpers.mjs](day12.js/helpers.mjs) — reusable named and default exports.

**Run with Node.js:**
```bash
node day12.js/modern-javascript.mjs
```

**Note:** These files use the `.mjs` extension so Node.js treats them as ES modules without changing the module configuration for the repository's older CommonJS practice files.

### 0. 🧑‍🎓 Student Records Management System — Day 08

A menu-driven student record manager built with an array of student objects. It brings together arrays and objects in a practical console application.

**Features implemented:**
- Add a student with a name, roll number, marks and department.
- Display all student records.
- Search for a student by name or roll number.
- Update a student's marks.
- Delete a student record.
- Calculate the class average.
- Check a student's pass/fail status.
- Find and display the student with the highest marks.
- Navigate the features through a repeating menu.

**Concepts practised:** Arrays of objects, object properties, array indexing, `push()`, `splice()`, `for` loops, functions, `switch`, `if/else`, `Number()`, `prompt()` and template literals.

**Source files:**
- [arrays-of-objects.js](day8.js/arrays-of-objects.js)
- [Student-Management-System.js](day8.js/Student-Management-System.js)

**Current learning note:** This is a learning project and can be improved further with stronger input validation, duplicate roll-number checks, and additional empty-list handling.
### 1. 🎓 Student Profile Manager — Day 07

A console-based student profile management project built with JavaScript objects. It displays student information, explores object keys and values, and updates the profile.

**Features:**
- Store student details such as name, age, roll number, department, semester and city.
- Display the profile using `Object.entries()`.
- Retrieve property names with `Object.keys()`.
- Retrieve property values with `Object.values()`.
- Add an email property and update the student's age.
- Delete the city property.
- Display the final updated profile.

**Concepts practised:** Objects, `Object.keys()`, `Object.values()`, `Object.entries()`, property addition, property updates, `delete`, loops, array indexing and template literals.

**Source files:**
- [object-methods.js](day7.js/object-methods.js)
- [FSP-student-profile-manager.js](day7.js/FSP-student-profile-manager.js)

### 2. 🎬 Cinema Booking System — In Progress

A console-based cinema booking application. The current code includes the movie list, selection flow, seat layout, booking operations and bill calculation logic.

**Current features and implementation:**
- Display available movies and ticket prices.
- Select a movie.
- Display a 4 × 4 cinema seat layout.
- Check whether a seat exists or is already booked.
- Book and cancel seats.
- View current bookings.
- Calculate subtotal, 5% tax and total bill.

**Concepts practised:** Arrays, nested arrays, objects, loops, functions, conditions, array methods, and basic application logic.

**Source:** [day6.js/FSP-Movie-Booking.js](day6.js/FSP-Movie-Booking.js)

### 3. 🌍 World Flags Manager

A country information management practice project.

- Display saved country information.
- Add new countries.
- Search for a country.
- Update country information.
- Delete countries.
- Count saved countries.

**Concepts practised:** Objects, arrays, loops, functions and object properties.

### 4. 💰 Personal Expense Tracker

A simple expense management application.

- View expenses and their amounts.
- Add and manage expense entries.
- Calculate total expenses.
- Practise working with related arrays.

**Concepts practised:** Arrays, loops, functions and array operations.

### 5. 🎓 Student Result Management System

A practice application for calculating student academic performance.

- Store student and subject information.
- Calculate total marks and percentage.
- Determine grades and pass/fail status.
- Display student results.

**Concepts practised:** Functions, arrow functions, conditions and calculations.

### 6. 📝 Smart Examination System

A console-based examination project.

- Display questions and answer choices.
- Accept student answers.
- Calculate scores.
- Display examination results.

**Concepts practised:** Functions, arrays, loops and conditional statements.

## 📂 Repository Structure

```text
JavaScript-Series/
│
├── day1.js
│
├── day2.js/
│   ├── Flag-Examination.js
│   ├── function.js
│   ├── if-else-if.js
│   └── loop.js
│
├── day3.js/
│   ├── arrow-functions.js
│   └── flagship-student-MS.js
│
├── day4.js/
│   ├── arrays.js
│   ├── arrays-operation.js
│   └── flagship-expense-CMS.js
│
├── day5.js/
│   ├── objects.js
│   └── FSP-CountryInfo.js
│
├── day6.js/
│   ├── nested-objects.js
│   └── FSP-Movie-Booking.js
│
├── day7.js/
│   ├── object-methods.js
│   └── FSP-student-profile-manager.js
│
├── day8.js/
│   ├── arrays-of-objects.js
│   └── Student-Management-System.js
│
└── README.md
```

## 🧰 Technologies & Tools

<p>
  <img src="https://skillicons.dev/icons?i=javascript,nodejs,vscode,git,github" />
</p>

| Tool | Purpose |
|---|---|
| JavaScript | Main programming language |
| Node.js | Running JavaScript code |
| Visual Studio Code | Writing and managing code |
| Git | Version control |
| GitHub | Hosting code and tracking progress |

## 🔁 My Daily Learning Workflow

```text
        📚 Learn a Concept
                |
                v
         💻 Write Code
                |
                v
       🧠 Solve Exercises
                |
                v
        🛠️ Build a Project
                |
                v
        📤 Commit & Push
                |
                v
          Repeat Daily
```

## 🎯 Long-Term Goal

My goal is to build strong programming fundamentals, become confident in problem-solving, and use that foundation to develop real-world software.

As I progress, I plan to explore:

- Advanced JavaScript
- Backend development and APIs
- Databases
- Full-stack development
- Artificial Intelligence and automation

This learning journey is one step toward my long-term goal of becoming an **AI Engineer**.

## 📈 Follow the Journey

I am learning consistently, improving through practice, and building projects one step at a time. This repository will continue to evolve with every new lesson and milestone.

<p align="center">
  <b>Learn. Practise. Build. Repeat. 🚀</b>
</p>

<p align="center">
  Made with ❤️ and JavaScript by <b>Hassan Ali</b>
  <br />
  <a href="https://github.com/HafizHassanAlee">GitHub Profile</a> •
  <a href="https://github.com/HafizHassanAlee/JavaScript-Series">JavaScript Series</a>
</p>
