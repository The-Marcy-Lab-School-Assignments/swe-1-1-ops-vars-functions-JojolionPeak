const {
  calculateArea,
  isEven,
  convertToFahrenheit,
  createGreeting,
  getInitials,
  formatPrice,
  getLarger,
  isValidAge,
} = require('./from-scratch');

//Test your functions here!

const calculateArea = (width, height) => {
  return (width * height);
};

const isEven = (number) => {
  if (number % 2 === 0) {
    return true;
  } else {
    return false;
  };
};

const convertToFahrenheit = (celsius) => {
  return (celsius * 9/5) + 32;
};

const createGreeting = (name) => {
  return `Hello, ${name}!`
};

const getInitials = (firstName, lastName) => {
  return firstName[0] + lastName[0];
};

const formatPrice = (price) => {
  let newPrice = `$${price}.00`
  return newPrice;
};

const getLarger = (num1, num2) => {
  if (num1 !== num2) {
    if (num1 > num2) {
      return num1;
    } else {
      return num2;
    };
  } else {
    return "The two numbers are equal.";
  };
};

const isValidAge = (age) => {
  if (age <= 120 && age > 0) {
    return true;
  } else {
    return false;
  };
};
