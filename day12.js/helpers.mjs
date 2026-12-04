// Day 12 — reusable helper functions (ES module)

// Named export: import this function by its exact name.
export const calculateTotal = (price, quantity) => price * quantity;

// Named export: an arrow function that formats a user's name.
export const formatName = (firstName, lastName) =>
    `${firstName.trim()} ${lastName.trim()}`;

// Default export: one main value from this module.
const TAX_RATE = 0.05;
export default TAX_RATE;
