console.log("Strings");

// Strings are for storing text
// Strings are written with quotes
// Everything in single quotes ('') or double quotes ("") is a string
// You can use single or double quotes, but not both at the same time
// You can use backticks (`) for template literals, which allow for multi-line
// strings and string interpolation

let str = "This is a Strring";
console.log(str);

// Template Strings
let name = "Alice";
let greeting = `Hello, ${name}! Welcome to learning JavaScript.`;
console.log(greeting);

let text = `He's often called "Johnny".`;
console.log(text);

let multiLine = `This is a multi-line string.
It can span multiple lines 
without needing special characters.`;
console.log(multiLine);

// length property in strings
let message = "Hello, World!";
console.log("Length of message: ", message.length);


// Escape Characters
//Because strings must be written within quotes, 
// JavaScript will misunderstand this string:
//The string will be chopped to "We are the so-called ".

// To solve this problem, you can use an backslash escape character.
// The backslash escape character (\) turns special characters into strings
let quote = "We are the so-called \"Vikings\" from the north.";
console.log(quote);


let text2 = "The character \\ is called backslash.";
console.log(text2)

// there are other escape characters like \n for new line, \t for tab, etc.
let multiLine2 = "This is a multi-line string.\nIt can span multiple lines\nwithout needing special characters.";
console.log(multiLine2);

// \b is for backspace, it removes the previous character
let backspaceExample = "Hello, World!\b";
console.log(backspaceExample); // Output will be "Hello, World" without the exclamation mark

// \f is for form feed, it is used to create a page break in the text
let formFeedExample = "This is the first page.\fThis is the second page.";
console.log(formFeedExample); // Output will be "This is the first page." followed by a page break and then "This is the second page."

// \n is for new line, it moves the text to the next line
let newLineExample = "This is the first line.\nThis is the second line.";
console.log(newLineExample); // Output will be "This is the first line." followed by a new line and then "This is the second line."

// \r is for carriage return, it moves the cursor to the beginning of the line
let carriageReturnExample = "Hello, World!\rHi!";
console.log(carriageReturnExample); // Output will be "Hi!lo, World!" because the cursor moves to the beginning of the line and overwrites "Hello"

// \t is for tab, it adds a tab space
let tabExample = "Name:\tAlice\nAge:\t30";
console.log(tabExample); // Output will be "Name:    Alice" followed by a new line and then "Age:     30"

// \v is for vertical tab, it adds a vertical tab space
let verticalTabExample = "Line 1\vLine 2\vLine 3";
console.log(verticalTabExample); // Output will be "Line 1" followed by a vertical tab and then "Line 2" followed by another vertical tab and then "Line 3"


// Most used string methods
// Name	Description
// at()	Returns an indexed character from a string
// charAt()	Returns the character at a specified index (position)
// charCodeAt()	Returns the Unicode of the character at a specified index
// codePointAt()	Returns the Unicode value at an index (position) in a string
// concat()	Returns two or more joined strings
// constructor	Returns the string's constructor function
// endsWith()	Returns if a string ends with a specified value
// fromCharCode()	Returns Unicode values as characters
// includes()	Returns if a string contains a specified value
// indexOf()	Returns the index (position) of the first occurrence of a value in a string
// isWellFormed()	Returns true if a string is well formed
// lastIndexOf()	Returns the index (position) of the last occurrence of a value in a string
// length	Returns the length of a string
// localeCompare()	Compares two strings in the current locale
// match()	Searches a string for a value, or a regular expression, and returns the matches
// matchAll()	Searches a string for a value, or a regular expression, and returns the matches
// padEnd()	Pads a string at the end
// padStart()	Pads a string from the start
// prototype	Allows you to add properties and methods to an object
// repeat()	Returns a new string with a number of copies of a string
// replace()	Searches a string for a pattern, and returns a string where the first match is replaced
// replaceAll()	Searches a string for a pattern and returns a new string where all matches are replaced
// search()	Searches a string for a value, or regular expression, and returns the index (position) of the match
// slice()	Extracts a part of a string and returns a new string
// split()	Splits a string into an array of substrings
// startsWith()	Checks whether a string begins with specified characters
// substr()	Deprecated. Use substring() or slice() instead.
// substring()	Extracts characters from a string, between two specified indices (positions)
// toLocaleLowerCase()	Returns a string converted to lowercase letters, using the host's locale
// toLocaleUpperCase()	Returns a string converted to uppercase letters, using the host's locale
// toLowerCase()	Returns a string converted to lowercase letters
// toString()	Returns a string or a string object as a string
// toUpperCase()	Returns a string converted to uppercase letters
// toWellFormed()	Returns a string where "lone surrogates" are replaced with the Unicode replacement character
// trim()	Returns a string with removed whitespaces
// trimEnd()	Returns a string with removed whitespaces from the end
// trimStart()	Returns a string with removed whitespaces from the start
// valueOf()	Returns the primitive value of a string or a string object


// Note:
// All string methods return a new value.
// They do not change the original string.

