const { spawn } = require('child_process');
const path = require('path');

/**
 * Helper function to run calculator with arguments
 */
function runCalculator(args) {
  return new Promise((resolve, reject) => {
    const calculator = spawn('node', [path.join(__dirname, '../calculator.js'), ...args]);
    let stdout = '';
    let stderr = '';

    calculator.stdout.on('data', (data) => {
      stdout += data.toString();
    });

    calculator.stderr.on('data', (data) => {
      stderr += data.toString();
    });

    calculator.on('close', (code) => {
      resolve({
        stdout: stdout.trim(),
        stderr: stderr.trim(),
        code
      });
    });

    calculator.on('error', reject);
  });
}

/**
 * Extract result number from output
 */
function extractResult(output) {
  const match = output.match(/Result: ([\d.-]+)/);
  return match ? parseFloat(match[1]) : null;
}

describe('Calculator CLI', () => {
  describe('Addition', () => {
    test('2 + 3 equals 5', async () => {
      const result = await runCalculator(['2', '+', '3']);
      expect(extractResult(result.stdout)).toBe(5);
      expect(result.code).toBe(0);
    });

    test('10 + 5 equals 15', async () => {
      const result = await runCalculator(['10', '+', '5']);
      expect(extractResult(result.stdout)).toBe(15);
      expect(result.code).toBe(0);
    });

    test('Multiple additions: 1 + 2 + 3 + 4 equals 10', async () => {
      const result = await runCalculator(['1', '+', '2', '3', '4']);
      expect(extractResult(result.stdout)).toBe(10);
      expect(result.code).toBe(0);
    });

    test('Negative number addition: -5 + 10 equals 5', async () => {
      const result = await runCalculator(['-5', '+', '10']);
      expect(extractResult(result.stdout)).toBe(5);
      expect(result.code).toBe(0);
    });

    test('Zero addition: 0 + 0 equals 0', async () => {
      const result = await runCalculator(['0', '+', '0']);
      expect(extractResult(result.stdout)).toBe(0);
      expect(result.code).toBe(0);
    });
  });

  describe('Subtraction', () => {
    test('10 - 4 equals 6', async () => {
      const result = await runCalculator(['10', '-', '4']);
      expect(extractResult(result.stdout)).toBe(6);
      expect(result.code).toBe(0);
    });

    test('5 - 10 equals -5', async () => {
      const result = await runCalculator(['5', '-', '10']);
      expect(extractResult(result.stdout)).toBe(-5);
      expect(result.code).toBe(0);
    });

    test('Multiple subtractions: 20 - 5 - 3 equals 12', async () => {
      const result = await runCalculator(['20', '-', '5', '3']);
      expect(extractResult(result.stdout)).toBe(12);
      expect(result.code).toBe(0);
    });

    test('Zero subtraction: 0 - 5 equals -5', async () => {
      const result = await runCalculator(['0', '-', '5']);
      expect(extractResult(result.stdout)).toBe(-5);
      expect(result.code).toBe(0);
    });

    test('Subtracting from zero: 5 - 5 equals 0', async () => {
      const result = await runCalculator(['5', '-', '5']);
      expect(extractResult(result.stdout)).toBe(0);
      expect(result.code).toBe(0);
    });
  });

  describe('Multiplication', () => {
    test('45 * 2 equals 90', async () => {
      const result = await runCalculator(['45', '*', '2']);
      expect(extractResult(result.stdout)).toBe(90);
      expect(result.code).toBe(0);
    });

    test('4 * 5 equals 20', async () => {
      const result = await runCalculator(['4', '*', '5']);
      expect(extractResult(result.stdout)).toBe(20);
      expect(result.code).toBe(0);
    });

    test('Multiple multiplications: 2 * 3 * 4 equals 24', async () => {
      const result = await runCalculator(['2', '*', '3', '4']);
      expect(extractResult(result.stdout)).toBe(24);
      expect(result.code).toBe(0);
    });

    test('Multiplication by zero: 5 * 0 equals 0', async () => {
      const result = await runCalculator(['5', '*', '0']);
      expect(extractResult(result.stdout)).toBe(0);
      expect(result.code).toBe(0);
    });

    test('Negative number multiplication: -3 * 4 equals -12', async () => {
      const result = await runCalculator(['-3', '*', '4']);
      expect(extractResult(result.stdout)).toBe(-12);
      expect(result.code).toBe(0);
    });

    test('Negative numbers multiplication: -2 * -3 equals 6', async () => {
      const result = await runCalculator(['-2', '*', '-3']);
      expect(extractResult(result.stdout)).toBe(6);
      expect(result.code).toBe(0);
    });
  });

  describe('Division', () => {
    test('20 / 5 equals 4', async () => {
      const result = await runCalculator(['20', '/', '5']);
      expect(extractResult(result.stdout)).toBe(4);
      expect(result.code).toBe(0);
    });

    test('10 / 2 equals 5', async () => {
      const result = await runCalculator(['10', '/', '2']);
      expect(extractResult(result.stdout)).toBe(5);
      expect(result.code).toBe(0);
    });

    test('Division with decimal result: 7 / 2 equals 3.5', async () => {
      const result = await runCalculator(['7', '/', '2']);
      expect(extractResult(result.stdout)).toBe(3.5);
      expect(result.code).toBe(0);
    });

    test('Multiple divisions: 100 / 10 / 2 equals 5', async () => {
      const result = await runCalculator(['100', '/', '10', '2']);
      expect(extractResult(result.stdout)).toBe(5);
      expect(result.code).toBe(0);
    });

    test('Negative number division: -20 / 4 equals -5', async () => {
      const result = await runCalculator(['-20', '/', '4']);
      expect(extractResult(result.stdout)).toBe(-5);
      expect(result.code).toBe(0);
    });

    test('Zero divided by number: 0 / 5 equals 0', async () => {
      const result = await runCalculator(['0', '/', '5']);
      expect(extractResult(result.stdout)).toBe(0);
      expect(result.code).toBe(0);
    });
  });

  describe('Edge Cases and Error Handling', () => {
    test('Division by zero returns error', async () => {
      const result = await runCalculator(['20', '/', '0']);
      expect(result.stderr).toContain('Cannot divide by zero');
      expect(result.code).toBe(1);
    });

    test('Division by zero in multiple divisions', async () => {
      const result = await runCalculator(['100', '/', '0', '5']);
      expect(result.stderr).toContain('Cannot divide by zero');
      expect(result.code).toBe(1);
    });

    test('Invalid operation returns error', async () => {
      const result = await runCalculator(['10', '&', '3']);
      expect(result.stderr).toContain('Unknown operation');
      expect(result.code).toBe(1);
    });

    test('Missing arguments returns error', async () => {
      const result = await runCalculator(['10']);
      expect(result.stderr).toContain('Usage');
      expect(result.code).toBe(1);
    });

    test('Non-numeric input returns error', async () => {
      const result = await runCalculator(['abc', '+', '5']);
      expect(result.stderr).toContain('valid numbers');
      expect(result.code).toBe(1);
    });

    test('Decimal numbers work: 2.5 + 1.5 equals 4', async () => {
      const result = await runCalculator(['2.5', '+', '1.5']);
      expect(extractResult(result.stdout)).toBe(4);
      expect(result.code).toBe(0);
    });

    test('Large numbers: 1000000 + 2000000 equals 3000000', async () => {
      const result = await runCalculator(['1000000', '+', '2000000']);
      expect(extractResult(result.stdout)).toBe(3000000);
      expect(result.code).toBe(0);
    });
  });

  describe('Modulo', () => {
    test('10 % 3 equals 1', async () => {
      const result = await runCalculator(['10', '%', '3']);
      expect(extractResult(result.stdout)).toBe(1);
      expect(result.code).toBe(0);
    });

    test('20 % 5 equals 0', async () => {
      const result = await runCalculator(['20', '%', '5']);
      expect(extractResult(result.stdout)).toBe(0);
      expect(result.code).toBe(0);
    });

    test('7 % 2 equals 1', async () => {
      const result = await runCalculator(['7', '%', '2']);
      expect(extractResult(result.stdout)).toBe(1);
      expect(result.code).toBe(0);
    });

    test('5 % 2 equals 1 (image example)', async () => {
      const result = await runCalculator(['5', '%', '2']);
      expect(extractResult(result.stdout)).toBe(1);
      expect(result.code).toBe(0);
    });

    test('Modulo by zero returns error', async () => {
      const result = await runCalculator(['10', '%', '0']);
      expect(result.stderr).toContain('divisor of zero');
      expect(result.code).toBe(1);
    });

    test('Modulo with negative numbers: -10 % 3 equals -1', async () => {
      const result = await runCalculator(['-10', '%', '3']);
      expect(extractResult(result.stdout)).toBe(-1);
      expect(result.code).toBe(0);
    });
  });

  describe('Exponentiation', () => {
    test('2 ** 8 equals 256', async () => {
      const result = await runCalculator(['2', '**', '8']);
      expect(extractResult(result.stdout)).toBe(256);
      expect(result.code).toBe(0);
    });

    test('2 ** 3 equals 8 (image example)', async () => {
      const result = await runCalculator(['2', '**', '3']);
      expect(extractResult(result.stdout)).toBe(8);
      expect(result.code).toBe(0);
    });

    test('5 ** 2 equals 25', async () => {
      const result = await runCalculator(['5', '**', '2']);
      expect(extractResult(result.stdout)).toBe(25);
      expect(result.code).toBe(0);
    });

    test('10 ** 0 equals 1', async () => {
      const result = await runCalculator(['10', '**', '0']);
      expect(extractResult(result.stdout)).toBe(1);
      expect(result.code).toBe(0);
    });

    test('2 ** -1 equals 0.5', async () => {
      const result = await runCalculator(['2', '**', '-1']);
      expect(extractResult(result.stdout)).toBe(0.5);
      expect(result.code).toBe(0);
    });

    test('Negative base with even exponent: -3 ** 2 equals 9', async () => {
      const result = await runCalculator(['-3', '**', '2']);
      expect(extractResult(result.stdout)).toBe(9);
      expect(result.code).toBe(0);
    });

    test('3 ** 3 equals 27', async () => {
      const result = await runCalculator(['3', '**', '3']);
      expect(extractResult(result.stdout)).toBe(27);
      expect(result.code).toBe(0);
    });
  });

  describe('Square Root', () => {
    test('√16 equals 4', async () => {
      const result = await runCalculator(['16', '√']);
      expect(extractResult(result.stdout)).toBe(4);
      expect(result.code).toBe(0);
    });

    test('√25 equals 5', async () => {
      const result = await runCalculator(['25', '√']);
      expect(extractResult(result.stdout)).toBe(5);
      expect(result.code).toBe(0);
    });

    test('√2 equals approximately 1.414', async () => {
      const result = await runCalculator(['2', '√']);
      const value = extractResult(result.stdout);
      expect(value).toBeCloseTo(1.414, 2);
      expect(result.code).toBe(0);
    });

    test('√0 equals 0', async () => {
      const result = await runCalculator(['0', '√']);
      expect(extractResult(result.stdout)).toBe(0);
      expect(result.code).toBe(0);
    });

    test('Square root of negative number returns error', async () => {
      const result = await runCalculator(['-9', '√']);
      expect(result.stderr).toContain('negative number');
      expect(result.code).toBe(1);
    });

    test('√100 equals 10', async () => {
      const result = await runCalculator(['100', '√']);
      expect(extractResult(result.stdout)).toBe(10);
      expect(result.code).toBe(0);
    });

    test('√1 equals 1', async () => {
      const result = await runCalculator(['1', '√']);
      expect(extractResult(result.stdout)).toBe(1);
      expect(result.code).toBe(0);
    });

    test('√144 equals 12', async () => {
      const result = await runCalculator(['144', '√']);
      expect(extractResult(result.stdout)).toBe(12);
      expect(result.code).toBe(0);
    });
  });
});
