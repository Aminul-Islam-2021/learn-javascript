// Logical Operators
// && - Logical AND
// || - Logical OR
// ! - Logical NOT

let x = 6;
let y = 3;

// Logical AND (&&)
console.log(x > 5 && y < 5); // true && true => true
console.log(x > 5 && y > 5); // true && false => false
// If both side conditions are true, then the result is true.
// If any one of the conditions is false, then the result is false.

// Logical OR (||)
console.log(x > 5 || y < 5); // true || true => true
console.log(x > 5 || y > 5); // true || false => true
console.log(x < 5 || y > 5); // false || false => false
// If any one of the conditions is true, then the result is true.
// If both conditions are false, then the result is false.

// Logical NOT (!)
console.log(!(x > 5)); // !(true) => false
console.log(!(y < 5)); // !(true) => false
console.log(!(x < 5)); // !(false) => true
console.log(!(y > 5)); // !(false) => true
// The logical NOT operator (!) negates the value of a boolean expression.
// If the expression is true, it returns false, and
// if the expression is false, it returns true.

// Comparison Operators
// == - Equal to
// === - Strict equal to
// != - Not equal to
// !== - Strict not equal to
// > - Greater than
// < - Less than
// >= - Greater than or equal to
// <= - Less than or equal to

let a = 5;
let b = "5";
let c = 5;

console.log("Comparison Operators 1 :", a == b); // true (loose comparison)
console.log("Comparison Operators 2 :", a === b); // false (strict comparison)
console.log("Comparison Operators 3 :", a != b); // false
console.log("Comparison Operators 4 :", a !== b); // true
console.log("Comparison Operators 5 :", a > c); // false
console.log("Comparison Operators 6 :", a < c); // false
console.log("Comparison Operators 7 :", a >= c); // true
console.log("Comparison Operators 8 :", a <= c); // true
console.log("Comparison Operators 9 :", a == 8); // false
console.log("Comparison Operators 10 :", a == 5); // true
console.log("Comparison Operators 11:", a == "5"); // true
console.log("Comparison Operators 12 :", a === 5); // true
console.log("Comparison Operators 13 :", a === "5"); // false
console.log("Comparison Operators 14 :", a != 8); // true
console.log("Comparison Operators 15 :", a !== 5); // false
console.log("Comparison Operators 16 :", a !== "5"); // true
console.log("Comparison Operators 17 :", a !== 8); // true

// String Comparison
let str = "hello";
let stri = "Hello";
let result = str > stri; // true (case-sensitive comparison)
console.log("String Comparison:", result);

// Assignment Operators
// = - Assignment
// += - Addition assignment
// -= - Subtraction assignment
// *= - Multiplication assignment
// /= - Division assignment
// %= - Modulus assignment
// **= - Exponentiation assignment

let num1 = 10;
let num2 = 8;
//num1 += 9; // num1 = num1 + 9 => num1 = 10 + 9 => num1 = 19
//num1 -= 4; // num1 = num1 - 4 => num1 = 19 - 4 => num1 = 15
// num1 *= 5; // num1 = num1 * 5 => num1 = 10 * 5 => num1 = 50
//num1 **= 2; // num1 = num1 ** 2 => num1 = 10 ** 2 => num1 = 100
num1 %= 4; // num1 = num1 % 2 => num1 = 10 % 4 => num1 = 2
console.log("Assignment Operator :", num1);

// JavaScript Arithmetic Operators
// +  Addition
// -  Subtraction
// *  Multiplication
// /  Division
// %  Modulus
// ** Exponentiation
// ++ Increment
// -- Decrement

// Example of Arithmetic Operators
let numA = 10;
let numB = 3;

console.log("Addition:", numA + numB); // 13
console.log("Subtraction:", numA - numB); // 7
console.log("Multiplication:", numA * numB); // 30
console.log("Division:", numA / numB); // 3.3333333333333335
console.log("Modulus:", numA % numB); // 1
console.log("Exponentiation:", numA ** numB); // 1000
console.log("Increment:", numA++); // 10 (returns the value before incrementing)
console.log("After Increment:", numA); // 11 (returns the value after incrementing)
console.log("Decrement:", numB--); // 3 (returns the value before decrementing)
console.log("After Decrement:", numB); // 2 (returns the value after decrementing)

// Ternary Operator
// condition ? expressionIfTrue : expressionIfFalse

let age = 18;
let canVote = age >= 18 ? "Yes, you can vote." : "No, you cannot vote.";
console.log("Ternary Operator:", canVote);

// Typeof Operator
// The typeof operator returns a string indicating the type of the unevaluated operand.
let e = 5;
let f = "hello";
let g = true;
console.log("Typeof Operator 1:", typeof e); // number
console.log("Typeof Operator 2:", typeof f); // string
console.log("Typeof Operator 3:", typeof g); // boolean

// Comma Operator
// The comma operator evaluates each of its operands (from left to right) and returns the value of the last operand.
let a1 = (1, 2, 3, 9); // Evaluates 1, then 2, then returns 9
console.log("Comma Operator:", a1); // 9

// Void Operator
// The void operator evaluates the given expression and then returns undefined.
let result1 = void (5 + 3); // Evaluates 5 + 3, but returns undefined
console.log("Void Operator:", result1); // undefined

// Delete Operator
// The delete operator is used to delete properties from an object.
let obj = { name: "Alice", age: 30 };
delete obj.age; // Deletes the 'age' property from the object
console.log("Delete Operator:", obj); // { name: "Alice" }

// In JavaScript, there are also other operators such as the spread operator (...), rest operator (...), and optional chaining operator (?.) which are used for specific purposes in modern JavaScript development.

// Spread Operator
let arr1 = [1, 2, 3];
let arr2 = [...arr1, 4, 5];
console.log("Spread Operator:", arr2); // [1, 2, 3, 4, 5]

// Rest Operator
function sum(...numbers) {
  return numbers.reduce((acc, curr) => acc + curr, 0);
}
console.log("Rest Operator:", sum(1, 2, 3, 4, 5)); // 15

// Optional Chaining Operator
let user = {
  name: "Alice",
  address: {
    street: "123 Main St",
    city: "Anytown",
  },
};
console.log("Optional Chaining Operator:", user.address?.city); // Anytown
console.log("Optional Chaining Operator:", user.phone?.number); // undefined

// These operators are essential for performing various operations in JavaScript and are widely used in different programming scenarios.

// JavaScript String Addition
// The + can also be used to add (concatenate) strings:

let str1 = "Hello, ";
let str2 = "world!";
let resultStr = str1 + " " + str2;
console.log("JavaScript String Addition:", resultStr); // Hello, world!

// The += assignment operator can also be used to add (concatenate) strings:
let str3 = "Hello, ";
str3 += "world!";
console.log("JavaScript String Addition with +=:", str3); // Hello, world!

// Adding Strings and Numbers
// Adding two numbers, will return the
// sum as a number like 5 + 5 = 10.

// Adding a number and a string,
// will return the sum as a concatenated string like 5 + "5" = "55".
let num7 = 5;
let str4 = "5";
let resultMix = num7 + str4;
console.log("Adding Strings and Numbers:", resultMix); // "55"

//If you add a number and a string, the result will be a string!

// If you want to perform addition with numbers, you can convert the string to a number using the Number() function or parseInt() function:
let num5 = 5;
let str5 = "5";
let resultNum = num5 + Number(str5);

// Alternatively, you can use parseInt() if you want to convert the string to an integer:
let resultNum2 = num5 + parseInt(str5);
console.log("Adding Strings and Numbers with Conversion:", resultNum);

// In JavaScript, the behavior of the + operator can
// lead to unexpected results when mixing strings and numbers, so it's important
// to be aware of how it works in different contexts.

// Bitwise Operators
// & - Bitwise AND
// | - Bitwise OR
// ^ - Bitwise XOR
// ~ - Bitwise NOT
// << - Left shift
// >> - Right shift
// >>> - Unsigned right shift

// Example of Bitwise Operators
let bitA = 5; // 0101 in binary
let bitB = 3; // 0011 in binary
console.log("Bitwise AND:", bitA & bitB); // 1 (0001 in binary)
console.log("Bitwise OR:", bitA | bitB); // 7 (0111 in binary)
console.log("Bitwise XOR:", bitA ^ bitB); // 6 (0110 in binary)
console.log("Bitwise NOT:", ~bitA); // -6 (inverts the bits of 5)
console.log("Left Shift:", bitA << 1); // 10 (0101 shifted left becomes 1010)
console.log("Right Shift:", bitA >> 1); // 2 (0101 shifted right becomes 0010)
console.log("Unsigned Right Shift:", bitA >>> 1); // 2 (0101 shifted right becomes 0010)

// Logical Operators with Non-Boolean Values
// In JavaScript, logical operators can also be used with non-boolean values.
// They return one of the operands based on the truthiness of the values.
let val1 = 0; // falsy
let val2 = "Hello"; // truthy
console.log("Logical AND with Non-Boolean Values:", val1 && val2); // 0 (returns the first falsy value)
console.log("Logical OR with Non-Boolean Values:", val1 || val2); // "Hello" (returns the first truthy value)
