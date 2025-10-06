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

const debugFunc = () => {
  const time = 'today';
  const name = 'Zo';
  let mood = 'happy';
  console.log('Hello ' + name + ", are you feeling " + mood + ' ' + time + '?');
  mood = 'sad';
  console.log("Oh no, I'm sorry you're feeling " + mood + ' ' + time + '.');
};

debugFunc();

module.exports = {
  debugFunc,
};


// const debugFunc = () => {
//   time = 'today';
//   console.log('Hello ' + name + ", are you feeling " + mood + ' ' + time + '?');
//   var name = 'Zo';
//   var mood = 'happy';

//   console.log("Oh no, I'm sorry you're feeling " + mood + ' ' + time + '.');
//   mood = 'sad';
// };

// debugFunc();

// module.exports = {
//   debugFunc,
// };
