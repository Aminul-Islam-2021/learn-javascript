// // ========================
// // LIVE CONSOLE DEMONSTRATIONS: all the advanced concepts and tricky outputs
// // ========================
// (function () {
//   console.log(
//     "%c🧠 JavaScript Variables — DEEP DIVE ACTIVE",
//     "color: #0ea5e9; font-size: 16px; font-weight: bold;",
//   );

//   // ---- 1. var vs let loop puzzle (actual outputs)
//   console.log("\n--- LOOP VAR/LET TRAP ---");
//   for (var iv = 0; iv < 3; iv++) {
//     setTimeout(() => console.log(`[var] loop index: ${iv}`), 20);
//   }
//   for (let il = 0; il < 3; il++) {
//     setTimeout(() => console.log(`[let] loop index: ${il}`), 20);
//   }

//   // ---- 2. Closure counter independent
//   function outerCounter() {
//     let count = 0;
//     return function () {
//       count++;
//       console.log(`Closure counter: ${count}`);
//     };
//   }
//   const c1 = outerCounter();
//   const c2 = outerCounter();
//   c1(); // 1
//   c1(); // 2
//   c2(); // 1 (separate closure)

//   // ---- 3. Hoisting shadow test (function scope)
//   var mammal = "whale";
//   function scopeTest() {
//     console.log(`Inside scopeTest before var: ${mammal}`); // undefined (hoisted)
//     var mammal = "dolphin";
//     console.log(`After assignment: ${mammal}`);
//   }
//   scopeTest();
//   console.log(`Global mammal: ${mammal}`); // whale

//   // ---- 4. TDZ check
//   try {
//     // console.log(tdzDemo); // would throw
//     let tdzDemo = "TDZ avoided";
//     console.log("TDZ example - let after decl:", tdzDemo);
//   } catch (e) {
//     console.warn(e);
//   }

//   // ---- 5. function hoisting vs expression
//   hoistedFunc(); // works
//   function hoistedFunc() {
//     console.log("✅ Function declaration hoisted!");
//   }
//   // notHoisted(); // TypeError if uncommented
//   var notHoisted = function () {
//     console.log("expression");
//   };

//   // ---- 6. Classic closure + loop with var (IIFE fix simulation)
//   for (var idx = 0; idx < 2; idx++) {
//     (function (j) {
//       setTimeout(() => console.log(`IIFE closure fix: ${j}`), 50);
//     })(idx);
//   }

//   // ---- 7. Shadowing: let vs block
//   let shadowMe = "outer";
//   if (true) {
//     let shadowMe = "inner";
//     console.log("Block shadow:", shadowMe); // inner
//   }
//   console.log("Outer after block:", shadowMe); // outer

//   // ---- 8. const mutability demo
//   const person = { name: "Alex", age: 28 };
//   person.age = 29;
//   console.log("Const object mutated:", person); // age 29

//   // ---- 9. Multiple closures from same outer but re-execution
//   function makeMultiplier(factor) {
//     return function (val) {
//       return val * factor;
//     };
//   }
//   const double = makeMultiplier(2);
//   const triple = makeMultiplier(3);
//   console.log(`double(5)=${double(5)}, triple(5)=${triple(5)}`); // 10,15

//   // ---- 10. tricky nested closure (lexical)
//   function trickyClosure() {
//     let value = 100;
//     function read() {
//       console.log("read value:", value);
//     }
//     function write(newVal) {
//       value = newVal;
//     }
//     return { read, write };
//   }
//   const t = trickyClosure();
//   t.read(); // 100
//   t.write(999);
//   t.read(); // 999

//   console.log(
//     "%c✅ All advanced variable & closure tests completed — see above outputs.",
//     "color: #16a34a; font-weight: bold;",
//   );
// })();

console.log("Learn Variable");

var a;

a = 10;
console.log(a);

var a = 20;
console.log(a);

function varFunc() {
  console.log(a);
}

varFunc();

console.log("var example complete");

let b;

b = 30;
console.log(b);

// let b = 40; // SyntaxError: Identifier 'b' has already been declared
b = 40;
console.log(b);

function letFunc() {
  console.log(b);
}

letFunc();

// function letFunc() {
//   let b = 50;
//   console.log(b);
// }

// letFunc();
console.log("let example complete");

// const c    // must be initialized at declaration


// c = 90; // TypeError: Assignment to constant variable.

function constFunc() {
  console.log(c,"2");
}
const c = 80;
console.log(c,"1");
constFunc();

console.log("const example complete");


function outer() {
  let count = 0;
  return function inner() {
    count++;
    console.log(count);
  };
}
const counter = outer();
counter(); // 1
counter(); // 2
counter(); // 3