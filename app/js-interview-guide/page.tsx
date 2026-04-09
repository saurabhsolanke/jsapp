import CodePlayground from '../components/CodePlayground';

export default function JSInterviewGuide() {
  return (
    <div>
      <h1>JavaScript Frontend Interview Quick Guide (20 Minutes)</h1>
      
      <div className="mt-4">
        <div className="card">
          <div className="card-body">
            <p className="text-lg">
              This guide covers key JavaScript concepts often asked in frontend interviews. 
              Given the short timeframe (around 20 minutes for these topics), focus on understanding 
              the core idea and being able to explain it clearly with a simple example.
            </p>
          </div>
        </div>

        {/* Section 1: Modern JavaScript (ES6+) Features */}
        <div className="card mt-4">
          <div className="card-header">
            <h2>1. Modern JavaScript (ES6+) Features</h2>
          </div>
          <div className="card-body">
            <p className="mb-3">
              ES6 (ECMAScript 2015) and later versions introduced significant syntax improvements 
              and features to make JavaScript more powerful, readable, and efficient.
            </p>
            
            <h3 className="mt-4 mb-2">Key Features:</h3>
            
            <h4 className="mt-3"><strong>let and const</strong></h4>
            <p>Block-scoped variable declarations (see Scope/Hoisting section for details).</p>
            
            <h4 className="mt-3"><strong>Arrow Functions</strong></h4>
            <p>Concise syntax for functions. Lexically binds <code>this</code>.</p>
            <pre className="code-block mt-2">
{`// Traditional function
function add(a, b) {
  return a + b;
}

// Arrow function
const add = (a, b) => a + b;

// With body
const multiply = (a, b) => {
  const result = a * b;
  return result;
};`}
            </pre>

            <h4 className="mt-3"><strong>Template Literals</strong></h4>
            <p>String interpolation using backticks (\`) and $&#123;expression&#125;. Allows multi-line strings easily.</p>
            <pre className="code-block mt-2">
{`const name = 'John';
const age = 30;

// Old way
const message = 'Hello, my name is ' + name + ' and I am ' + age + ' years old.';

// Template literals
const message = \`Hello, my name is \${name} and I am \${age} years old.\`;

// Multi-line
const html = \`
  <div>
    <h1>Hello \${name}</h1>
    <p>Age: \${age}</p>
  </div>
\`;`}
            </pre>

            <h4 className="mt-3"><strong>Destructuring Assignment</strong></h4>
            <p>Unpack values from arrays or properties from objects into distinct variables.</p>
            <pre className="code-block mt-2">
{`// Object destructuring
const user = { name: 'Alice', age: 25, city: 'NYC' };
const { name, age } = user;
console.log(name, age); // Alice 25

// Array destructuring
const colors = ['red', 'green', 'blue'];
const [first, second] = colors;
console.log(first, second); // red green

// With default values
const { country = 'USA' } = user;
console.log(country); // USA

// Nested destructuring
const person = {
  name: 'Bob',
  address: {
    city: 'Boston',
    zip: '02101'
  }
};
const { address: { city } } = person;
console.log(city); // Boston`}
            </pre>

            <h4 className="mt-3"><strong>Spread (...) / Rest (...) Operators</strong></h4>
            <p><strong>Spread:</strong> Expands iterables into individual elements.</p>
            <p><strong>Rest:</strong> Collects multiple function arguments into a single array parameter.</p>
            <pre className="code-block mt-2">
{`// Spread operator
const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];
const combined = [...arr1, ...arr2]; // [1, 2, 3, 4, 5, 6]

const obj1 = { a: 1, b: 2 };
const obj2 = { c: 3, d: 4 };
const merged = { ...obj1, ...obj2 }; // { a: 1, b: 2, c: 3, d: 4 }

// Rest parameter
function sum(...numbers) {
  return numbers.reduce((total, num) => total + num, 0);
}
console.log(sum(1, 2, 3, 4)); // 10

// Rest in destructuring
const [first, ...rest] = [1, 2, 3, 4, 5];
console.log(first); // 1
console.log(rest);  // [2, 3, 4, 5]`}
            </pre>

            <h4 className="mt-3"><strong>Classes</strong></h4>
            <p>Syntactic sugar over JavaScript's prototype-based inheritance.</p>
            <pre className="code-block mt-2">
{`class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }
  
  greet() {
    console.log(\`Hello, I'm \${this.name}\`);
  }
  
  static species() {
    return 'Homo sapiens';
  }
}

class Employee extends Person {
  constructor(name, age, jobTitle) {
    super(name, age);
    this.jobTitle = jobTitle;
  }
  
  work() {
    console.log(\`\${this.name} is working as \${this.jobTitle}\`);
  }
}

const emp = new Employee('John', 30, 'Developer');
emp.greet(); // Hello, I'm John
emp.work();  // John is working as Developer`}
            </pre>

            <h4 className="mt-3"><strong>Modules (import/export)</strong></h4>
            <p>Native way to organize code into reusable files/modules.</p>
            <pre className="code-block mt-2">
{`// math.js
export const add = (a, b) => a + b;
export const subtract = (a, b) => a - b;
export default class Calculator {
  multiply(a, b) {
    return a * b;
  }
}

// app.js
import Calculator, { add, subtract } from './math.js';
console.log(add(5, 3));        // 8
console.log(subtract(5, 3));   // 2
const calc = new Calculator();
console.log(calc.multiply(5, 3)); // 15`}
            </pre>

            <div className="mt-4 p-3 bg-gray-100 dark:bg-gray-800 rounded">
              <h4><strong>Potential Interview Questions:</strong></h4>
              <ul className="list-disc ml-6 mt-2">
                <li>Can you explain the difference between var, let, and const?</li>
                <li>What are the benefits of using arrow functions?</li>
                <li>Show me an example of object or array destructuring.</li>
                <li>What's the difference between the Spread and Rest operators?</li>
              </ul>
            </div>
          </div>
        </div>

        <CodePlayground 
          title="Try ES6+ Features"
          initialCode={`// Template literals
const name = 'Alice';
const greeting = \`Hello, \${name}!\`;
console.log(greeting);

// Destructuring
const user = { name: 'Bob', age: 25 };
const { name: userName, age } = user;
console.log(userName, age);

// Spread operator
const arr1 = [1, 2, 3];
const arr2 = [...arr1, 4, 5];
console.log(arr2);

// Arrow function
const multiply = (a, b) => a * b;
console.log(multiply(3, 4));

// Rest parameter
const sum = (...numbers) => numbers.reduce((a, b) => a + b);
console.log(sum(1, 2, 3, 4, 5));`}
        />

        {/* Section 2: JS Execution Context */}
        <div className="card mt-4">
          <div className="card-header">
            <h2>2. JS Execution Context</h2>
          </div>
          <div className="card-body">
            <p className="mb-3">
              The environment or "box" where JavaScript code is evaluated and executed. 
              Every time code runs, it's within an execution context.
            </p>
            
            <h3 className="mt-4 mb-2">Key Points:</h3>
            
            <h4 className="mt-3"><strong>Types of Execution Context</strong></h4>
            <ul className="list-disc ml-6">
              <li><strong>Global Execution Context (GEC):</strong> Base context for code running in the global scope</li>
              <li><strong>Function Execution Context (FEC):</strong> Created whenever a function is invoked</li>
            </ul>

            <h4 className="mt-3"><strong>Creation Phase</strong></h4>
            <p>Memory is allocated. The engine sets up:</p>
            <ul className="list-disc ml-6">
              <li>Variable Environment (hoists variable/function declarations)</li>
              <li>Scope Chain</li>
              <li>Determines the value of <code>this</code></li>
            </ul>

            <h4 className="mt-3"><strong>Execution Phase</strong></h4>
            <p>Code is executed line by line. Values are assigned to variables.</p>

            <h4 className="mt-3"><strong>Call Stack (Execution Stack)</strong></h4>
            <p>Manages execution contexts. When a function is called, its FEC is pushed onto the stack. 
            When it returns, it's popped off. The GEC is at the bottom.</p>

            <pre className="code-block mt-3">
{`// Example of Execution Context
var x = 10;

function outer() {
  var y = 20;
  
  function inner() {
    var z = 30;
    console.log(x + y + z); // 60
  }
  
  inner();
}

outer();

// Execution flow:
// 1. Global Execution Context created
//    - x = undefined (creation phase)
//    - outer function stored
// 2. Global Execution Phase
//    - x = 10
//    - outer() called
// 3. outer() Function Execution Context created
//    - y = undefined
//    - inner function stored
// 4. outer() Execution Phase
//    - y = 20
//    - inner() called
// 5. inner() Function Execution Context created
//    - z = undefined
// 6. inner() Execution Phase
//    - z = 30
//    - console.log executed
// 7. inner() context popped off
// 8. outer() context popped off
// 9. Back to Global context`}
            </pre>

            <div className="mt-4 p-3 bg-gray-100 dark:bg-gray-800 rounded">
              <h4><strong>Potential Interview Questions:</strong></h4>
              <ul className="list-disc ml-6 mt-2">
                <li>What is an execution context?</li>
                <li>Explain the Call Stack and how it relates to function calls.</li>
                <li>What happens during the creation phase of an execution context?</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Section 3: Event Loop */}
        <div className="card mt-4">
          <div className="card-header">
            <h2>3. Event Loop in JS</h2>
          </div>
          <div className="card-body">
            <p className="mb-3">
              JavaScript is single-threaded, but it handles asynchronous operations without blocking 
              the main thread using the Event Loop mechanism.
            </p>
            
            <h3 className="mt-4 mb-2">Key Components:</h3>
            
            <ul className="list-disc ml-6">
              <li><strong>Call Stack:</strong> Where synchronous code execution happens</li>
              <li><strong>Web APIs / C++ APIs:</strong> Handle asynchronous tasks (setTimeout, fetch, DOM events)</li>
              <li><strong>Callback Queue (Task Queue):</strong> Holds callbacks for async tasks that have completed</li>
              <li><strong>Microtask Queue:</strong> Holds Promise callbacks (.then, .catch, .finally) - higher priority</li>
              <li><strong>Event Loop:</strong> Continuously checks if Call Stack is empty, then processes microtasks, then tasks</li>
            </ul>

            <pre className="code-block mt-3">
{`// Event Loop Example
console.log('1: Start');

setTimeout(() => {
  console.log('2: Timeout');
}, 0);

Promise.resolve().then(() => {
  console.log('3: Promise');
});

console.log('4: End');

// Output:
// 1: Start
// 4: End
// 3: Promise (Microtask - higher priority)
// 2: Timeout (Callback Queue - lower priority)

// More complex example
console.log('A');

setTimeout(() => console.log('B'), 0);

Promise.resolve()
  .then(() => console.log('C'))
  .then(() => console.log('D'));

console.log('E');

// Output: A, E, C, D, B`}
            </pre>

            <h4 className="mt-3"><strong>How It Works:</strong></h4>
            <pre className="code-block">
{`1. Execute synchronous code (Call Stack)
2. When async operation completes:
   - Promise callbacks → Microtask Queue
   - Other callbacks → Callback Queue
3. When Call Stack is empty:
   - Process ALL microtasks
   - Then process ONE task from Callback Queue
   - Repeat`}
            </pre>

            <div className="mt-4 p-3 bg-gray-100 dark:bg-gray-800 rounded">
              <h4><strong>Potential Interview Questions:</strong></h4>
              <ul className="list-disc ml-6 mt-2">
                <li>How does JavaScript handle asynchronous operations if it's single-threaded?</li>
                <li>Explain the roles of the Call Stack, Callback Queue, and Event Loop.</li>
                <li>What's the difference between the Microtask Queue and the Callback Queue?</li>
              </ul>
            </div>
          </div>
        </div>

        <CodePlayground 
          title="Try Event Loop Examples"
          initialCode={`console.log('Start');

// Callback Queue (Task Queue)
setTimeout(() => {
  console.log('Timeout 1');
}, 0);

// Microtask Queue (Promise)
Promise.resolve()
  .then(() => console.log('Promise 1'))
  .then(() => console.log('Promise 2'));

// Callback Queue
setTimeout(() => {
  console.log('Timeout 2');
}, 0);

console.log('End');

// Output order:
// Start
// End
// Promise 1
// Promise 2
// Timeout 1
// Timeout 2`}
        />

        {/* Section 4: Promises */}
        <div className="card mt-4">
          <div className="card-header">
            <h2>4. Promises in JS</h2>
          </div>
          <div className="card-body">
            <p className="mb-3">
              An object representing the eventual completion (or failure) of an asynchronous operation 
              and its resulting value.
            </p>
            
            <h3 className="mt-4 mb-2">Promise States:</h3>
            <ul className="list-disc ml-6">
              <li><strong>Pending:</strong> Initial state, neither fulfilled nor rejected</li>
              <li><strong>Fulfilled:</strong> Operation completed successfully (resolves with a value)</li>
              <li><strong>Rejected:</strong> Operation failed (rejects with an error/reason)</li>
            </ul>

            <pre className="code-block mt-3">
{`// Creating a Promise
const myPromise = new Promise((resolve, reject) => {
  const success = true;
  
  setTimeout(() => {
    if (success) {
      resolve('Operation successful!');
    } else {
      reject('Operation failed!');
    }
  }, 1000);
});

// Using a Promise
myPromise
  .then(result => {
    console.log(result); // Operation successful!
    return 'Next value';
  })
  .then(value => {
    console.log(value); // Next value
  })
  .catch(error => {
    console.error(error);
  })
  .finally(() => {
    console.log('Cleanup or final action');
  });`}
            </pre>

            <h4 className="mt-3"><strong>Promise Chaining</strong></h4>
            <pre className="code-block">
{`// Chaining promises
fetch('https://api.example.com/user/1')
  .then(response => response.json())
  .then(user => {
    console.log('User:', user);
    return fetch(\`https://api.example.com/posts?userId=\${user.id}\`);
  })
  .then(response => response.json())
  .then(posts => {
    console.log('Posts:', posts);
  })
  .catch(error => {
    console.error('Error:', error);
  });`}
            </pre>

            <h4 className="mt-3"><strong>async/await</strong></h4>
            <p>Syntactic sugar built on top of Promises, making async code look synchronous.</p>
            <pre className="code-block mt-2">
{`// Using async/await
async function fetchUserData() {
  try {
    const userResponse = await fetch('https://api.example.com/user/1');
    const user = await userResponse.json();
    console.log('User:', user);
    
    const postsResponse = await fetch(\`https://api.example.com/posts?userId=\${user.id}\`);
    const posts = await postsResponse.json();
    console.log('Posts:', posts);
    
    return { user, posts };
  } catch (error) {
    console.error('Error:', error);
    throw error;
  }
}

// async functions always return a Promise
fetchUserData().then(data => console.log('Done:', data));`}
            </pre>

            <h4 className="mt-3"><strong>Promise Static Methods</strong></h4>
            <pre className="code-block">
{`// Promise.all - waits for all promises (fails if any fails)
const promise1 = Promise.resolve(3);
const promise2 = 42;
const promise3 = new Promise(resolve => setTimeout(() => resolve('foo'), 100));

Promise.all([promise1, promise2, promise3])
  .then(values => console.log(values)); // [3, 42, 'foo']

// Promise.race - first to settle wins
Promise.race([
  new Promise(resolve => setTimeout(() => resolve('slow'), 500)),
  new Promise(resolve => setTimeout(() => resolve('fast'), 100))
]).then(value => console.log(value)); // 'fast'

// Promise.allSettled - waits for all, doesn't fail
Promise.allSettled([
  Promise.resolve('success'),
  Promise.reject('error')
]).then(results => console.log(results));
// [{ status: 'fulfilled', value: 'success' }, { status: 'rejected', reason: 'error' }]`}
            </pre>

            <div className="mt-4 p-3 bg-gray-100 dark:bg-gray-800 rounded">
              <h4><strong>Potential Interview Questions:</strong></h4>
              <ul className="list-disc ml-6 mt-2">
                <li>What problem do Promises solve? (Callback hell, better async management)</li>
                <li>What are the different states of a Promise?</li>
                <li>Explain how async/await works and how it relates to Promises.</li>
                <li>What's the difference between Promise.all and Promise.race?</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Section 5: Single Threaded JS */}
        <div className="card mt-4">
          <div className="card-header">
            <h2>5. Single Threaded JS</h2>
          </div>
          <div className="card-body">
            <p className="mb-3">
              JavaScript code execution runs on a single main thread. This means it can only perform 
              one operation at a time in a specific order.
            </p>
            
            <h3 className="mt-4 mb-2">Key Concepts:</h3>
            
            <h4 className="mt-3"><strong>One Task at a Time</strong></h4>
            <p>
              Instructions are executed sequentially. If a task takes a long time (e.g., complex calculation), 
              it blocks subsequent code from running, potentially freezing the UI in browsers.
            </p>

            <h4 className="mt-3"><strong>Concurrency Model</strong></h4>
            <p>
              Asynchronous operations (I/O, timers) are handed off to the environment (Browser APIs, Node.js APIs) 
              which operate potentially on different threads. When these tasks complete, their callbacks are 
              queued for execution back on the main JS thread via the Event Loop.
            </p>

            <pre className="code-block mt-3">
{`// Blocking code (BAD)
console.log('Start');

// This blocks for 3 seconds!
const end = Date.now() + 3000;
while (Date.now() < end) {
  // Busy waiting - blocks the thread
}

console.log('End after 3 seconds');

// Non-blocking code (GOOD)
console.log('Start');

setTimeout(() => {
  console.log('This runs after 3 seconds');
}, 3000);

console.log('End immediately');
// The main thread is free to do other work!`}
            </pre>

            <h4 className="mt-3"><strong>Implications</strong></h4>
            <ul className="list-disc ml-6">
              <li>Must write non-blocking code using async patterns</li>
              <li>Long-running computations should be broken up or moved to Web Workers</li>
              <li>I/O operations should always be asynchronous</li>
              <li>UI responsiveness depends on keeping the main thread free</li>
            </ul>

            <div className="mt-4 p-3 bg-gray-100 dark:bg-gray-800 rounded">
              <h4><strong>Potential Interview Questions:</strong></h4>
              <ul className="list-disc ml-6 mt-2">
                <li>What does it mean that JavaScript is single-threaded?</li>
                <li>If JS is single-threaded, how can it perform tasks like fetching data without freezing?</li>
                <li>What is 'blocking' in JavaScript?</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Section 6: IIFE */}
        <div className="card mt-4">
          <div className="card-header">
            <h2>6. IIFE (Immediately Invoked Function Expressions)</h2>
          </div>
          <div className="card-body">
            <p className="mb-3">
              A JavaScript function that is defined and executed as soon as it's created.
            </p>
            
            <h3 className="mt-4 mb-2">Syntax:</h3>
            <pre className="code-block">
{`// Method 1
(function() {
  // code here
})();

// Method 2
(function() {
  // code here
}());

// Arrow function IIFE
(() => {
  // code here
})();

// With parameters
(function(name) {
  console.log('Hello, ' + name);
})('John');`}
            </pre>

            <h4 className="mt-3"><strong>Primary Use Cases:</strong></h4>
            
            <h5 className="mt-2"><strong>1. Create Private Scope</strong></h5>
            <pre className="code-block">
{`// Without IIFE - global pollution
var count = 0;
function increment() {
  count++;
}
// count is accessible globally

// With IIFE - private scope
(function() {
  var count = 0;
  function increment() {
    count++;
    console.log(count);
  }
  increment(); // 1
  increment(); // 2
})();

// console.log(count); // ReferenceError: count is not defined`}
            </pre>

            <h5 className="mt-2"><strong>2. Module Pattern</strong></h5>
            <pre className="code-block">
{`const calculator = (function() {
  // Private variables
  let result = 0;
  
  // Private function
  function validate(num) {
    return typeof num === 'number';
  }
  
  // Public API
  return {
    add: function(num) {
      if (validate(num)) {
        result += num;
      }
      return this;
    },
    subtract: function(num) {
      if (validate(num)) {
        result -= num;
      }
      return this;
    },
    getResult: function() {
      return result;
    }
  };
})();

calculator.add(5).add(3).subtract(2);
console.log(calculator.getResult()); // 6
// console.log(calculator.result); // undefined (private!)`}
            </pre>

            <h5 className="mt-2"><strong>3. Avoid Variable Collisions</strong></h5>
            <pre className="code-block">
{`// Library A
(function() {
  var $ = 'Library A';
  console.log($);
})();

// Library B
(function() {
  var $ = 'Library B';
  console.log($);
})();

// No conflict!`}
            </pre>

            <h4 className="mt-3"><strong>Modern Relevance</strong></h4>
            <p>
              Less common now due to ES6 Modules providing a standard, cleaner way to manage scope 
              and dependencies. Still useful occasionally for specific scoping needs or in environments 
              without module support.
            </p>

            <div className="mt-4 p-3 bg-gray-100 dark:bg-gray-800 rounded">
              <h4><strong>Potential Interview Questions:</strong></h4>
              <ul className="list-disc ml-6 mt-2">
                <li>What is an IIFE and why would you use one?</li>
                <li>Are IIFEs still necessary with ES6 modules?</li>
                <li>How do IIFEs help with variable scope?</li>
              </ul>
            </div>
          </div>
        </div>

        <CodePlayground 
          title="Try IIFE Examples"
          initialCode={`// Basic IIFE
(function() {
  console.log('IIFE executed!');
})();

// IIFE with parameters
(function(name, age) {
  console.log(\`Name: \${name}, Age: \${age}\`);
})('Alice', 25);

// Module pattern with IIFE
const counter = (function() {
  let count = 0;
  
  return {
    increment: () => ++count,
    decrement: () => --count,
    getCount: () => count
  };
})();

console.log(counter.increment()); // 1
console.log(counter.increment()); // 2
console.log(counter.getCount());  // 2`}
        />

        {/* Section 7: Scope and Hoisting */}
        <div className="card mt-4">
          <div className="card-header">
            <h2>7. Scope and Hoisting</h2>
          </div>
          <div className="card-body">
            <h3 className="mt-2 mb-2">Scope</h3>
            <p className="mb-3">
              Determines the accessibility (visibility) of variables and functions at various parts 
              of your code during runtime.
            </p>
            
            <h4 className="mt-3"><strong>Types of Scope:</strong></h4>
            
            <h5 className="mt-2"><strong>1. Global Scope</strong></h5>
            <p>Variables declared outside any function or block. Accessible everywhere.</p>
            <pre className="code-block">
{`var globalVar = 'I am global';

function test() {
  console.log(globalVar); // Accessible
}

test();
console.log(globalVar); // Accessible`}
            </pre>

            <h5 className="mt-2"><strong>2. Function Scope</strong></h5>
            <p>Variables declared inside a function. Accessible only within that function.</p>
            <pre className="code-block">
{`function myFunction() {
  var functionVar = 'I am function-scoped';
  console.log(functionVar); // Works
}

myFunction();
// console.log(functionVar); // ReferenceError`}
            </pre>

            <h5 className="mt-2"><strong>3. Block Scope</strong></h5>
            <p>Variables declared inside a block (&#123; ... &#125;) using let or const. var is NOT block-scoped.</p>
            <pre className="code-block">
{`if (true) {
  var varVariable = 'var is NOT block-scoped';
  let letVariable = 'let is block-scoped';
  const constVariable = 'const is block-scoped';
}

console.log(varVariable);    // Works
// console.log(letVariable);    // ReferenceError
// console.log(constVariable);  // ReferenceError

// Loop example
for (var i = 0; i < 3; i++) {
  // i is accessible outside
}
console.log(i); // 3

for (let j = 0; j < 3; j++) {
  // j is block-scoped
}
// console.log(j); // ReferenceError`}
            </pre>

            <h3 className="mt-4 mb-2">Hoisting</h3>
            <p className="mb-3">
              JavaScript's default behavior of moving declarations (but not initializations) to the 
              top of their containing scope before code execution.
            </p>

            <h4 className="mt-3"><strong>var Hoisting</strong></h4>
            <pre className="code-block">
{`console.log(x); // undefined (not ReferenceError)
var x = 5;
console.log(x); // 5

// Behind the scenes:
// var x;           // Declaration hoisted
// console.log(x);  // undefined
// x = 5;           // Assignment stays
// console.log(x);  // 5`}
            </pre>

            <h4 className="mt-3"><strong>let and const - Temporal Dead Zone (TDZ)</strong></h4>
            <pre className="code-block">
{`// console.log(y); // ReferenceError
let y = 10;

// console.log(z); // ReferenceError
const z = 20;

// let and const are hoisted but not initialized
// Accessing before declaration = TDZ error`}
            </pre>

            <h4 className="mt-3"><strong>Function Hoisting</strong></h4>
            <pre className="code-block">
{`// Function Declaration - fully hoisted
sayHello(); // Works!
function sayHello() {
  console.log('Hello');
}

// Function Expression - only variable hoisted
// sayGoodbye(); // TypeError: sayGoodbye is not a function
var sayGoodbye = function() {
  console.log('Goodbye');
};
sayGoodbye(); // Works now

// Arrow Function - same as function expression
// greet(); // ReferenceError or TypeError
const greet = () => console.log('Hi');
greet(); // Works now`}
            </pre>

            <h4 className="mt-3"><strong>var vs let vs const Summary</strong></h4>
            <table className="w-full border-collapse border border-gray-400 mt-2">
              <thead>
                <tr className="bg-gray-200 dark:bg-gray-700">
                  <th className="border border-gray-400 p-2">Feature</th>
                  <th className="border border-gray-400 p-2">var</th>
                  <th className="border border-gray-400 p-2">let</th>
                  <th className="border border-gray-400 p-2">const</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-gray-400 p-2">Scope</td>
                  <td className="border border-gray-400 p-2">Function</td>
                  <td className="border border-gray-400 p-2">Block</td>
                  <td className="border border-gray-400 p-2">Block</td>
                </tr>
                <tr>
                  <td className="border border-gray-400 p-2">Hoisting</td>
                  <td className="border border-gray-400 p-2">Yes (initialized with undefined)</td>
                  <td className="border border-gray-400 p-2">Yes (in TDZ)</td>
                  <td className="border border-gray-400 p-2">Yes (in TDZ)</td>
                </tr>
                <tr>
                  <td className="border border-gray-400 p-2">Reassignable</td>
                  <td className="border border-gray-400 p-2">Yes</td>
                  <td className="border border-gray-400 p-2">Yes</td>
                  <td className="border border-gray-400 p-2">No</td>
                </tr>
                <tr>
                  <td className="border border-gray-400 p-2">Must Initialize</td>
                  <td className="border border-gray-400 p-2">No</td>
                  <td className="border border-gray-400 p-2">No</td>
                  <td className="border border-gray-400 p-2">Yes</td>
                </tr>
              </tbody>
            </table>

            <div className="mt-4 p-3 bg-gray-100 dark:bg-gray-800 rounded">
              <h4><strong>Potential Interview Questions:</strong></h4>
              <ul className="list-disc ml-6 mt-2">
                <li>Explain the difference between var, let, and const in terms of scope and hoisting.</li>
                <li>What is hoisting in JavaScript?</li>
                <li>What is the Temporal Dead Zone (TDZ)?</li>
                <li>What's the difference in hoisting between function declarations and function expressions?</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Section 8: Callbacks */}
        <div className="card mt-4">
          <div className="card-header">
            <h2>8. Callbacks in JS</h2>
          </div>
          <div className="card-body">
            <p className="mb-3">
              A function that is passed as an argument to another function, with the intention of being 
              executed ("called back") at a later time, often after an asynchronous operation has completed.
            </p>
            
            <h3 className="mt-4 mb-2">Basic Callback Example:</h3>
            <pre className="code-block">
{`function greet(name, callback) {
  console.log('Hello, ' + name);
  callback();
}

function sayGoodbye() {
  console.log('Goodbye!');
}

greet('John', sayGoodbye);
// Output:
// Hello, John
// Goodbye!`}
            </pre>

            <h4 className="mt-3"><strong>Asynchronous Callbacks</strong></h4>
            <pre className="code-block">
{`// setTimeout
console.log('Start');

setTimeout(function() {
  console.log('This runs after 2 seconds');
}, 2000);

console.log('End');

// Output:
// Start
// End
// This runs after 2 seconds

// Event listeners
document.getElementById('button').addEventListener('click', function() {
  console.log('Button clicked!');
});

// Reading files (Node.js)
const fs = require('fs');
fs.readFile('file.txt', 'utf8', function(err, data) {
  if (err) {
    console.error('Error:', err);
    return;
  }
  console.log('File contents:', data);
});`}
            </pre>

            <h4 className="mt-3"><strong>Higher-Order Functions with Callbacks</strong></h4>
            <pre className="code-block">
{`// Array methods use callbacks
const numbers = [1, 2, 3, 4, 5];

// map
const doubled = numbers.map(function(num) {
  return num * 2;
});
console.log(doubled); // [2, 4, 6, 8, 10]

// filter
const evens = numbers.filter(function(num) {
  return num % 2 === 0;
});
console.log(evens); // [2, 4]

// forEach
numbers.forEach(function(num) {
  console.log(num);
});

// reduce
const sum = numbers.reduce(function(total, num) {
  return total + num;
}, 0);
console.log(sum); // 15`}
            </pre>

            <h4 className="mt-3"><strong>Callback Hell (Pyramid of Doom)</strong></h4>
            <p>Deeply nested callbacks can become hard to read and maintain.</p>
            <pre className="code-block">
{`// BAD - Callback Hell
getData(function(a) {
  getMoreData(a, function(b) {
    getMoreData(b, function(c) {
      getMoreData(c, function(d) {
        getMoreData(d, function(e) {
          console.log('Finally done!', e);
        });
      });
    });
  });
});

// BETTER - Using Promises
getData()
  .then(a => getMoreData(a))
  .then(b => getMoreData(b))
  .then(c => getMoreData(c))
  .then(d => getMoreData(d))
  .then(e => console.log('Finally done!', e))
  .catch(error => console.error(error));

// BEST - Using async/await
async function processData() {
  try {
    const a = await getData();
    const b = await getMoreData(a);
    const c = await getMoreData(b);
    const d = await getMoreData(c);
    const e = await getMoreData(d);
    console.log('Finally done!', e);
  } catch (error) {
    console.error(error);
  }
}`}
            </pre>

            <h4 className="mt-3"><strong>Error-First Callback Pattern (Node.js)</strong></h4>
            <pre className="code-block">
{`function readFile(filename, callback) {
  // Simulated async operation
  setTimeout(() => {
    const error = null; // or new Error('File not found')
    const data = 'File contents';
    
    // First argument is always error
    callback(error, data);
  }, 1000);
}

readFile('example.txt', function(err, data) {
  if (err) {
    console.error('Error:', err);
    return;
  }
  console.log('Data:', data);
});`}
            </pre>

            <div className="mt-4 p-3 bg-gray-100 dark:bg-gray-800 rounded">
              <h4><strong>Potential Interview Questions:</strong></h4>
              <ul className="list-disc ml-6 mt-2">
                <li>What is a callback function?</li>
                <li>Can you give an example of where callbacks are used?</li>
                <li>What is 'callback hell' and how can it be avoided?</li>
                <li>What is a higher-order function?</li>
              </ul>
            </div>
          </div>
        </div>

        <CodePlayground 
          title="Try Callbacks"
          initialCode={`// Basic callback
function processData(data, callback) {
  console.log('Processing:', data);
  const result = data.toUpperCase();
  callback(result);
}

processData('hello', function(result) {
  console.log('Result:', result);
});

// Array methods with callbacks
const numbers = [1, 2, 3, 4, 5];

const squared = numbers.map(n => n * n);
console.log('Squared:', squared);

const evens = numbers.filter(n => n % 2 === 0);
console.log('Evens:', evens);

const sum = numbers.reduce((total, n) => total + n, 0);
console.log('Sum:', sum);

// Async callback simulation
function fetchData(callback) {
  setTimeout(() => {
    callback('Data loaded!');
  }, 1000);
}

console.log('Fetching...');
fetchData(result => console.log(result));`}
        />

        {/* Section 9: Navigator Object */}
        <div className="card mt-4">
          <div className="card-header">
            <h2>9. Navigator Object</h2>
          </div>
          <div className="card-body">
            <p className="mb-3">
              The Navigator object contains information about the browser and the user's system. 
              It's available as <code>window.navigator</code> or just <code>navigator</code>.
            </p>
            
            <h3 className="mt-4 mb-2">Common Properties and Methods:</h3>
            
            <pre className="code-block">
{`// Browser information
console.log(navigator.userAgent);     // Browser user agent string
console.log(navigator.appName);       // Browser name
console.log(navigator.appVersion);    // Browser version
console.log(navigator.platform);      // Operating system platform

// Language
console.log(navigator.language);      // User's preferred language
console.log(navigator.languages);     // Array of preferred languages

// Online status
console.log(navigator.onLine);        // true if online, false if offline

// Cookies enabled
console.log(navigator.cookieEnabled); // true if cookies enabled

// Hardware
console.log(navigator.hardwareConcurrency); // Number of CPU cores

// Geolocation
navigator.geolocation.getCurrentPosition(
  position => {
    console.log('Latitude:', position.coords.latitude);
    console.log('Longitude:', position.coords.longitude);
  },
  error => {
    console.error('Error getting location:', error);
  }
);

// Clipboard API
navigator.clipboard.writeText('Hello, World!')
  .then(() => console.log('Text copied to clipboard'))
  .catch(err => console.error('Failed to copy:', err));

navigator.clipboard.readText()
  .then(text => console.log('Clipboard contents:', text))
  .catch(err => console.error('Failed to read:', err));

// Service Workers
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('/sw.js')
    .then(registration => console.log('Service Worker registered'))
    .catch(error => console.error('Registration failed:', error));
}

// Media Devices
navigator.mediaDevices.getUserMedia({ video: true, audio: true })
  .then(stream => {
    // Use the stream (camera/microphone access)
  })
  .catch(error => console.error('Media access denied:', error));

// Battery Status
navigator.getBattery().then(battery => {
  console.log('Battery level:', battery.level * 100 + '%');
  console.log('Charging:', battery.charging);
});`}
            </pre>

            <h4 className="mt-3"><strong>Feature Detection</strong></h4>
            <p>Use Navigator to detect browser capabilities before using features:</p>
            <pre className="code-block">
{`// Check if features are available
if ('geolocation' in navigator) {
  // Geolocation is available
}

if ('serviceWorker' in navigator) {
  // Service Workers are supported
}

if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
  // Camera/microphone access available
}

if (navigator.clipboard) {
  // Clipboard API is available
}`}
            </pre>

            <h4 className="mt-3"><strong>User Agent Detection (Use with Caution)</strong></h4>
            <pre className="code-block">
{`const ua = navigator.userAgent.toLowerCase();

if (ua.includes('chrome')) {
  console.log('Chrome browser');
} else if (ua.includes('firefox')) {
  console.log('Firefox browser');
} else if (ua.includes('safari')) {
  console.log('Safari browser');
}

// Better: Feature detection instead of browser detection
if (typeof window.IntersectionObserver !== 'undefined') {
  // Use IntersectionObserver
} else {
  // Fallback or polyfill
}`}
            </pre>

            <div className="mt-4 p-3 bg-gray-100 dark:bg-gray-800 rounded">
              <h4><strong>Potential Interview Questions:</strong></h4>
              <ul className="list-disc ml-6 mt-2">
                <li>What is the Navigator object used for?</li>
                <li>How would you detect if a user is online or offline?</li>
                <li>Why is feature detection better than browser detection?</li>
                <li>How can you access the user's geolocation?</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Quick Reference Summary */}
        <div className="card mt-4">
          <div className="card-header">
            <h2>Quick Reference Summary</h2>
          </div>
          <div className="card-body">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-bold mb-2">ES6+ Features</h4>
                <ul className="list-disc ml-6 text-sm">
                  <li>let/const - block scoped</li>
                  <li>Arrow functions - concise, lexical this</li>
                  <li>Template literals - string interpolation</li>
                  <li>Destructuring - unpack values</li>
                  <li>Spread/Rest - expand/collect</li>
                  <li>Classes - syntactic sugar</li>
                  <li>Modules - import/export</li>
                </ul>
              </div>

              <div>
                <h4 className="font-bold mb-2">Execution Context</h4>
                <ul className="list-disc ml-6 text-sm">
                  <li>GEC - Global Execution Context</li>
                  <li>FEC - Function Execution Context</li>
                  <li>Creation Phase - memory allocation</li>
                  <li>Execution Phase - code runs</li>
                  <li>Call Stack - manages contexts</li>
                </ul>
              </div>

              <div>
                <h4 className="font-bold mb-2">Event Loop</h4>
                <ul className="list-disc ml-6 text-sm">
                  <li>Call Stack - sync execution</li>
                  <li>Web APIs - async operations</li>
                  <li>Microtask Queue - Promises (priority)</li>
                  <li>Callback Queue - other callbacks</li>
                  <li>Event Loop - orchestrates all</li>
                </ul>
              </div>

              <div>
                <h4 className="font-bold mb-2">Promises</h4>
                <ul className="list-disc ml-6 text-sm">
                  <li>States: pending, fulfilled, rejected</li>
                  <li>.then() - handle success</li>
                  <li>.catch() - handle errors</li>
                  <li>.finally() - cleanup</li>
                  <li>async/await - syntactic sugar</li>
                </ul>
              </div>

              <div>
                <h4 className="font-bold mb-2">Scope & Hoisting</h4>
                <ul className="list-disc ml-6 text-sm">
                  <li>Global - accessible everywhere</li>
                  <li>Function - function scoped</li>
                  <li>Block - &#123;&#125; scoped (let/const)</li>
                  <li>var - hoisted, initialized undefined</li>
                  <li>let/const - hoisted, TDZ</li>
                  <li>Functions - fully hoisted</li>
                </ul>
              </div>

              <div>
                <h4 className="font-bold mb-2">Callbacks</h4>
                <ul className="list-disc ml-6 text-sm">
                  <li>Function passed as argument</li>
                  <li>Executed later</li>
                  <li>Used in async operations</li>
                  <li>Higher-order functions</li>
                  <li>Callback hell - avoid with Promises</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

