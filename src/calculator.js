#!/usr/bin/env node

/**
 * Node.js CLI Calculator
 * 
 * Supported Operations:
 * - Addition (+): Add two or more numbers
 * - Subtraction (-): Subtract one number from another
 * - Multiplication (*): Multiply two or more numbers
 * - Division (/): Divide one number by another
 * - Modulo (%): Return remainder of division
 * - Exponentiation (**): Raise a number to a power
 * - Square Root (√): Calculate the square root of a number
 */

function modulo(a, b) {
  if (b === 0) {
    throw new Error('Cannot calculate modulo with divisor of zero');
  }
  return a % b;
}

function power(base, exponent) {
  return Math.pow(base, exponent);
}

function squareRoot(n) {
  if (n < 0) {
    throw new Error('Cannot calculate square root of a negative number');
  }
  return Math.sqrt(n);
}

const args = process.argv.slice(2);

if (args.length < 2) {
  console.error('Usage: calculator.js <number1> <operation> [number2] [number3] ...');
  console.error('Operations: + (addition), - (subtraction), * (multiplication), / (division)');
  console.error('            % (modulo), ** (exponentiation), √ (square root)');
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

  // Modulo operation
  case '%':
    if (numbers.length !== 2) {
      console.error('Error: Modulo operation requires exactly two numbers');
      process.exit(1);
    }
    try {
      result = modulo(numbers[0], numbers[1]);
    } catch (error) {
      console.error(`Error: ${error.message}`);
      process.exit(1);
    }
    break;

  // Exponentiation operation
  case '**':
    if (numbers.length !== 2) {
      console.error('Error: Exponentiation operation requires exactly two numbers');
      process.exit(1);
    }
    result = power(numbers[0], numbers[1]);
    break;

  // Square root operation
  case '√':
    if (numbers.length !== 1) {
      console.error('Error: Square root operation requires exactly one number');
      process.exit(1);
    }
    try {
      result = squareRoot(numbers[0]);
    } catch (error) {
      console.error(`Error: ${error.message}`);
      process.exit(1);
    }
    break;

  default:
    console.error(`Error: Unknown operation '${operation}'. Supported operations: +, -, *, /, %, **, √`);
    process.exit(1);
}

console.log(`Result: ${result}`);
