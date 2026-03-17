// problem 1
export const capitalizeText = (input) => {
  if (typeof input !== "string") {
    throw new TypeError("parameter should be string");
  }
  return input.toUpperCase();
};

// problem 2
export const createArray = (number) => {
  return Array.from(Array(number).keys());
};

// problem 3
export const obj = { id: 1 };
export const obj1 = { x: obj };
export const obj2 = { x: obj };

// problem 4
export function CheckPositivity(x) {
  return x > 0 ? true : false;
}

// problem 5
export function MathUtils() {}

MathUtils.prototype.sum = function (a, b) {
  return a + b;
};

MathUtils.sub = function (a, b) {
  return a - b;
};

// problem 6
export function Mult(x) {
  return x * 2;
}

// problem 7
export const obj3 = { a: { b: [{ x: 1 }] } };