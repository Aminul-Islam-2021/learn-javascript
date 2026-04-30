console.log("Conditionals");

// Conditional statements allow us to execute different blocks of code based on certain conditions.
// There are several types of conditional statements in JavaScript, including if, else if, else, and switch statements.
// 1. if else, if else if else
// 2. switch case
// 3. Ternary
// 4. Booleans
// 5. Logical

// 1. if else, if else if else
// Syntax:
/*
if (condition) {
    // block of code to be executed if the condition is true
    // utherwise, if the condition is false, 
    // then the block of code will be skipped. 
    // and returns nothing
}
*/

let age = 16;

if (age >= 18) {
  console.log("You are selected for voting");
}

// This statement checks if the value of age is greater than or equal to 18. If it is, it will print "You are selected for voting" to the console. If age is less than 18, nothing will be printed.

let isAdult = 22;

if (isAdult >= 18) {
  console.log("You are selected for voting");
}

// if else statement:-
//---------------------------
// Syntax:
//---------------------------
/*
if (condition) {
    // block of code to be executed if the condition is true
} else {
    // block of code to be executed if the condition is false
}
*/

// Example:
let age1 = 19;
if (age1 >= 18) {
  console.log("You can vote");
} else {
  console.log("You can't vote");
}

// if else if else statement:-
//---------------------------
// Syntax:
//-----------------------------
/*
if (condition1) {
    // block of code to be executed if condition1 is true
} else if (condition2) {
    // block of code to be executed if condition2 is true
    // you can have as many else if statements as you want
} else {
    // block of code to be executed if none of the conditions are true
}
*/

// Example:
let marks = 79;
let grade;

if (marks >= 90) {
  grade = "A+";
} else if (marks >= 80) {
  grade = "B";
} else if (marks >= 70) {
  grade = "C";
} else {
  grade = "D";
}
console.log(grade);

// Switch case Statement:-
//--------------------------
// Syntax:
/*
switch (expression) {
    case value1:
        // code to be executed if expression equals value1
        break;
    case value2:
        // code to be executed if expression equals value2
        break;
    default:
        // code to be executed if expression doesn't match any case
}
*/

// Example:
let day = 6;
let dayName;

switch (day) {
  case 1:
    dayName = "Monday";
    break;
  case 2:
    dayName = "Tuesday";
    break;
  case 3:
    dayName = "Wednesday";
    break;
  case 4:
    dayName = "Thursday";
    break;
  case 5:
    dayName = "Friday";
    break;
  case 6:
    dayName = "Saturday";
    break;
  case 7:
    dayName = "Sunday";
    break;
  default:
    dayName = "Invalid day";
}

console.log(dayName);

// Ternary Operator:-
//--------------------------
// Syntax:
/*
condition ? expressionIfTrue : expressionIfFalse
*/
// Example:
let age2 = 20;
let canDrive = age2 >= 18 ? "You can drive!" : "You cannot drive!";
console.log(canDrive);

// Another example:
let age3 = 16;
let text = age3 >= 18 ? "You can drive!" : "You cannot drive!";
console.log(text);


// Boolean:-
// A boolean is a data type that can have one of two values: true or false.
// Example:
let isRaining = true;
let isSunny = false;
console.log("Is it raining?", isRaining); // true
console.log("Is it sunny?", isSunny); // false


// Logical Operators:-
// Logical operators are used to combine multiple conditions in a single statement.
// The logical operators in JavaScript are:
// 1. && (AND)
// 2. || (OR)
// 3. ! (NOT)