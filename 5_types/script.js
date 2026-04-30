console.log("Types");

// String Example
let name = "My name is Aminul";
console.log(typeof name); // string

let color = "Yellow";
console.log(typeof color); // string

// Number Example
let num = 26;
console.log(typeof num); // number

let floatNum = 26.24;
console.log(typeof floatNum); // number

// Object Example
let obj = {
  name: "Aminul",
  age: 26,
  isAdult: true,
  subject: ["Bangla", "English", "Math"],
};
console.log(typeof obj); // object

let myArray = ["Bangla", "English", "Math"];
console.log(typeof myArray); // object

// Boolean Example
let isAdult = true;
console.log(typeof isAdult); // boolean

// Undefined Example
var empty = console.log(typeof empty); // undefined
let x
console.log(typeof(x)) // undefined

// Null Example
let valNull = null
console.log(typeof(valNull)) // object & mistake


// Symbol Example
const s = Symbol();
console.log(typeof(s))