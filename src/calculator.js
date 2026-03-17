#!/usr/bin/env node

/**
 * Node.js CLI Calculator
 * 
 * Supported Operations:
 * - Addition (+): Add two or more numbers
 * - Subtraction (-): Subtract one number from another
 * - Multiplication (*): Multiply two or more numbers
 * - Division (/): Divide one number by another
 */

const args = process.argv.slice(2);

if (args.length < 3) {
  console.error('Usage: calculator.js <number1> <operation> <number2> [number3] ...');
  console.error('Operations: + (addition), - (subtraction), * (multiplication), / (division)');
  process.exit(1);
}

const operation = args[1];
const numbers = args.filter((_, index) => index !== 1).map(Number);

if (numbers.some(isNaN)) {
  console.error('Error: All numeric arguments must be valid numbers');
  process.exit(1);
}

let result;

switch (operation) {
  // Addition operation
  case '+':
    result = numbers.reduce((sum, num) => sum + num, 0);
    break;

  // Subtraction operation
  case '-':
    result = numbers.reduce((diff, num) => diff - num);
    break;

  // Multiplication operation
  case '*':
    result = numbers.reduce((product, num) => product * num, 1);
    break;

  // Division operation
  case '/':
    const divisors = numbers.slice(1);
    if (divisors.some(num => num === 0)) {
      console.error('Error: Cannot divide by zero');
      process.exit(1);
    }
    result = numbers.reduce((quotient, num) => quotient / num);
    break;

  default:
    console.error(`Error: Unknown operation '${operation}'. Supported operations: +, -, *, /`);
    process.exit(1);
}

console.log(`Result: ${result}`);
