console.log("Loops");

// There are
// 1. for loop
// 2. while loop
// 3. do while loop
// 4. for in loop
// 5. for of loop
// 6. forEach loop
// 7. Break and continue
// 8. Control flow statement

// 1. for loop
//
// for (initialization; condition; increment/decrement) {
//     // code to be executed
// }

for (let i = 0; i < 5; i++) {
  console.log("for: ", i);
}

let cars = ["BMW", "Volvo", "Saab", "Ford", "Fiat", "Audi"];
for (let i = 0; i < cars.length; i++) {
  console.log("for: ", cars[i]);
}

// 2. while loop
//
// while (condition) {
//     // code to be executed
// }

let i = 0;
while (i < 5) {
  console.log("while: ", i);
  i++;
}

// 3. do while loop
//
// do {
//     // code to be executed
// } while (condition);

let j = 0;
do {
  console.log("do while: ", j);
  j++;
} while (j < 5);

// 4. for in loop
//
// for (variable in object) {
//     // code to be executed
// }
let person = { fname: "John", lname: "Doe", age: 25 };
for (let key in person) {
  console.log("for in: ", key + ": " + person[key]);
}

// 5. for of loop
//
// for (variable of iterable) {
//     // code to be executed
// }
let cars2 = ["BMW", "Volvo", "Saab", "Ford", "Fiat", "Audi"];
for (let car of cars2) {
  console.log("for of: ", car);
}

// 6. forEach loop
//
// array.forEach(function(currentValue, index, arr), thisValue);
let cars3 = ["BMW", "Volvo", "Saab", "Ford", "Fiat", "Audi"];
cars3.forEach(function (car, index) {
  console.log("forEach: ", index + ": " + car);
});

// 7. Break and continue
// break: Exits the loop
// continue: Skips the current iteration and continues with the next one
for (let i = 0; i < 5; i++) {
  if (i === 2) {
    continue; // Skip the iteration when i is 2
  }
  console.log("Break/Continue: ", i);
}

// 8. Control flow statement
// Control flow statements are used to control the flow of execution in a program. They include if, else, switch, etc.
let age = 18;
if (age < 18) {
  console.log("You are a minor.");
} else if (age === 18) {
  console.log("You are just an adult.");
} else {
  console.log("You are an adult.");
}

// Nested loops
for (let i = 1; i <= 3; i++) {
  for (let j = 1; j <= 3; j++) {
    console.log(`Nested loops: ${i}, ${j}`);
  }
}

// map method
let numbers = [1, 2, 3, 4, 5];
let squares = numbers.map(function (num) {
  return num * num;
});
console.log("Squares: ", squares);

// filter method
let evenNumbers = numbers.filter(function (num) {
  return num % 2 === 0;
});
console.log("Even numbers: ", evenNumbers);



// reduce method
let sum = numbers.reduce(function (accumulator, currentValue) {
  return accumulator + currentValue;
}, 0);
console.log("Sum: ", sum);

// for...in loop with objects
let student = {
  name: "Alice",
  age: 20,
  grade: "A"
};
for (let key in student) {
  console.log("for...in with objects: ", key + ": " + student[key]);
}


// for...of loop with strings
let str = "Hello";
for (let char of str) {
  console.log("for...of with strings: ", char);
}


// forEach loop with arrays
let fruits = ["Apple", "Banana", "Cherry"];
fruits.forEach(function (fruit, index) {
  console.log("forEach with arrays: ", index + ": " + fruit);
});


