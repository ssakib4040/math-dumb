const INVALID_NUMBER = "Not a number";

exports.addition = (num1 = 0, num2 = 0) => {
  if (isNaN(num1) || isNaN(num2)) return INVALID_NUMBER;
  return num1 + num2;
};

exports.multiplication = (num1 = 0, num2 = 0) => {
  if (isNaN(num1) || isNaN(num2)) return INVALID_NUMBER;
  return num1 * num2;
};

exports.substraction = (num1 = 0, num2 = 0) => {
  if (isNaN(num1) || isNaN(num2)) return INVALID_NUMBER;
  return num1 - num2;
};

exports.division = (num1 = 0, num2 = 0) => {
  if (isNaN(num1) || isNaN(num2)) return INVALID_NUMBER;
  return num1 / num2;
};

// Keep the original spelling as part of the public API.
exports.subtraction = exports.substraction;

function finite(value, name) {
  if (typeof value !== "number" || !Number.isFinite(value)) {
    throw new TypeError(`${name} must be a finite number`);
  }
}

function values(numbers) {
  if (!Array.isArray(numbers) || numbers.length === 0) {
    throw new TypeError("values must be a non-empty array of finite numbers");
  }
  for (const number of numbers) finite(number, "value");
}

exports.sum = (numbers) => {
  values(numbers);
  return numbers.reduce((total, number) => total + number, 0);
};

exports.average = (numbers) => {
  values(numbers);
  return exports.sum(numbers) / numbers.length;
};

exports.median = (numbers) => {
  values(numbers);
  const sorted = [...numbers].sort((a, b) => a - b);
  const middle = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[middle] : sorted[middle - 1] / 2 + sorted[middle] / 2;
};

exports.percentage = (part, whole) => {
  finite(part, "part");
  finite(whole, "whole");
  if (whole === 0) throw new RangeError("whole must not be zero");
  return (part / whole) * 100;
};

exports.clamp = (value, min, max) => {
  finite(value, "value");
  finite(min, "min");
  finite(max, "max");
  if (min > max) throw new RangeError("min must not exceed max");
  return Math.min(Math.max(value, min), max);
};

exports.round = (value, decimals = 0) => {
  finite(value, "value");
  if (!Number.isInteger(decimals) || decimals < 0 || decimals > 100) {
    throw new RangeError("decimals must be an integer from 0 to 100");
  }
  // Exponent notation avoids overflow in an explicit 10 ** decimals factor.
  const [coefficient, exponent = "0"] = value.toString().split("e");
  const shifted = Number(`${coefficient}e${Number(exponent) + decimals}`);
  if (!Number.isFinite(shifted)) return value;
  const [rounded, roundedExponent = "0"] = Math.round(shifted).toString().split("e");
  return Number(`${rounded}e${Number(roundedExponent) - decimals}`);
};
