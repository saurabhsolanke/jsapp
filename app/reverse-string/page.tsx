import CodePlayground from '../components/CodePlayground';

export default function ReverseString() {
  return (
    <div>
      <h1>Reverse a String</h1>
      
      <div className="mt-4">
        <h2>String Reversal Techniques</h2>
        <p>
          Reversing a string is a common interview question and programming exercise. 
          JavaScript provides multiple approaches to solve this problem.
        </p>

        <CodePlayground 
          title="Try Reversing Strings"
          initialCode={`// Method 1: Built-in methods (easiest)
function reverseString1(str) {
  return str.split('').reverse().join('');
}

console.log('=== Method 1: Built-in ===');
console.log(reverseString1('hello'));
console.log(reverseString1('JavaScript'));

// Method 2: For loop
function reverseString2(str) {
  let reversed = '';
  for (let i = str.length - 1; i >= 0; i--) {
    reversed += str[i];
  }
  return reversed;
}

console.log('\\n=== Method 2: For Loop ===');
console.log(reverseString2('hello'));
console.log(reverseString2('JavaScript'));

// Method 3: Reduce
function reverseString3(str) {
  return str.split('').reduce((rev, char) => char + rev, '');
}

console.log('\\n=== Method 3: Reduce ===');
console.log(reverseString3('hello'));
console.log(reverseString3('JavaScript'));`}
        />
        
        <div className="card mt-4">
          <div className="card-header">
            <h3>Method 1: Built-in Methods (Easiest)</h3>
          </div>
          <div className="card-body">
            <pre className="code-block">
{`function reverseString1(str) {
  return str.split('').reverse().join('');
}

console.log(reverseString1('hello')); // 'olleh'
console.log(reverseString1('JavaScript')); // 'tpircSavaJ'
console.log(reverseString1('12345')); // '54321'

// Explanation:
// 1. split('') - converts string to array of characters
// 2. reverse() - reverses the array
// 3. join('') - converts array back to string

// Step by step:
const str = 'hello';
const arr = str.split('');      // ['h', 'e', 'l', 'l', 'o']
const reversed = arr.reverse(); // ['o', 'l', 'l', 'e', 'h']
const result = reversed.join(''); // 'olleh'

// One-liner with arrow function
const reverse = str => str.split('').reverse().join('');
console.log(reverse('world')); // 'dlrow'`}
            </pre>
          </div>
        </div>

        <div className="card mt-4">
          <div className="card-header">
            <h3>Method 2: For Loop</h3>
          </div>
          <div className="card-body">
            <pre className="code-block">
{`function reverseString2(str) {
  let reversed = '';
  
  for (let i = str.length - 1; i >= 0; i--) {
    reversed += str[i];
  }
  
  return reversed;
}

console.log(reverseString2('hello')); // 'olleh'
console.log(reverseString2('JavaScript')); // 'tpircSavaJ'

// Alternative: Forward loop
function reverseString2b(str) {
  let reversed = '';
  
  for (let i = 0; i < str.length; i++) {
    reversed = str[i] + reversed; // Prepend each character
  }
  
  return reversed;
}

console.log(reverseString2b('world')); // 'dlrow'

// For...of loop
function reverseString2c(str) {
  let reversed = '';
  
  for (const char of str) {
    reversed = char + reversed;
  }
  
  return reversed;
}

console.log(reverseString2c('coding')); // 'gnidoc'`}
            </pre>
          </div>
        </div>

        <div className="card mt-4">
          <div className="card-header">
            <h3>Method 3: Array Reduce</h3>
          </div>
          <div className="card-body">
            <pre className="code-block">
{`function reverseString3(str) {
  return str.split('').reduce((reversed, char) => {
    return char + reversed;
  }, '');
}

console.log(reverseString3('hello')); // 'olleh'

// More concise version
function reverseString3b(str) {
  return str.split('').reduce((rev, char) => char + rev, '');
}

console.log(reverseString3b('JavaScript')); // 'tpircSavaJ'

// With array spread
function reverseString3c(str) {
  return [...str].reduce((rev, char) => char + rev, '');
}

console.log(reverseString3c('world')); // 'dlrow'

// Explanation:
// reduce iterates through each character
// Each character is prepended to the accumulated string
// Initial value is empty string ''`}
            </pre>
          </div>
        </div>

        <div className="card mt-4">
          <div className="card-header">
            <h3>Method 4: Recursion</h3>
          </div>
          <div className="card-body">
            <pre className="code-block">
{`function reverseString4(str) {
  // Base case: empty or single character
  if (str.length <= 1) {
    return str;
  }
  
  // Recursive case: last char + reverse of rest
  return str[str.length - 1] + reverseString4(str.slice(0, -1));
}

console.log(reverseString4('hello')); // 'olleh'

// Alternative recursive approach
function reverseString4b(str) {
  if (str === '') {
    return '';
  }
  
  return reverseString4b(str.slice(1)) + str[0];
}

console.log(reverseString4b('JavaScript')); // 'tpircSavaJ'

// Explanation (for 'abc'):
// reverseString4b('abc')
//   = reverseString4b('bc') + 'a'
//   = (reverseString4b('c') + 'b') + 'a'
//   = ((reverseString4b('') + 'c') + 'b') + 'a'
//   = (('' + 'c') + 'b') + 'a'
//   = 'cba'

// Tail recursion optimized
function reverseString4c(str, reversed = '') {
  if (str === '') {
    return reversed;
  }
  
  return reverseString4c(str.slice(1), str[0] + reversed);
}

console.log(reverseString4c('world')); // 'dlrow'`}
            </pre>
          </div>
        </div>

        <div className="card mt-4">
          <div className="card-header">
            <h3>Method 5: Two Pointers / In-Place (Arrays)</h3>
          </div>
          <div className="card-body">
            <pre className="code-block">
{`// In-place reversal (works with arrays)
function reverseArray(arr) {
  let left = 0;
  let right = arr.length - 1;
  
  while (left < right) {
    // Swap elements
    [arr[left], arr[right]] = [arr[right], arr[left]];
    left++;
    right--;
  }
  
  return arr;
}

// For strings (convert to array first)
function reverseString5(str) {
  const arr = str.split('');
  let left = 0;
  let right = arr.length - 1;
  
  while (left < right) {
    [arr[left], arr[right]] = [arr[right], arr[left]];
    left++;
    right--;
  }
  
  return arr.join('');
}

console.log(reverseString5('hello')); // 'olleh'

// Without destructuring
function reverseString5b(str) {
  const arr = str.split('');
  let left = 0;
  let right = arr.length - 1;
  
  while (left < right) {
    const temp = arr[left];
    arr[left] = arr[right];
    arr[right] = temp;
    left++;
    right--;
  }
  
  return arr.join('');
}

console.log(reverseString5b('JavaScript')); // 'tpircSavaJ'`}
            </pre>
          </div>
        </div>

        <div className="card mt-4">
          <div className="card-header">
            <h3>Bonus: Special Cases</h3>
          </div>
          <div className="card-body">
            <pre className="code-block">
{`// Reverse words in a sentence
function reverseWords(sentence) {
  return sentence.split(' ').reverse().join(' ');
}

console.log(reverseWords('Hello World JavaScript'));
// 'JavaScript World Hello'

// Reverse each word individually
function reverseEachWord(sentence) {
  return sentence
    .split(' ')
    .map(word => word.split('').reverse().join(''))
    .join(' ');
}

console.log(reverseEachWord('Hello World'));
// 'olleH dlroW'

// Reverse string but keep word order
function reverseStringKeepWords(sentence) {
  return sentence
    .split(' ')
    .map(word => word.split('').reverse().join(''))
    .join(' ');
}

// Palindrome check (using reverse)
function isPalindrome(str) {
  const cleaned = str.toLowerCase().replace(/[^a-z0-9]/g, '');
  return cleaned === cleaned.split('').reverse().join('');
}

console.log(isPalindrome('A man a plan a canal Panama')); // true
console.log(isPalindrome('race a car')); // false
console.log(isPalindrome('Was it a car or a cat I saw')); // true

// Performance comparison
const longString = 'a'.repeat(100000);

console.time('Built-in methods');
reverseString1(longString);
console.timeEnd('Built-in methods');

console.time('For loop');
reverseString2(longString);
console.timeEnd('For loop');

console.time('Reduce');
reverseString3(longString);
console.timeEnd('Reduce');

// Result: For loop is usually fastest for very long strings
// Built-in methods are fastest for short-medium strings and most readable`}
            </pre>
          </div>
        </div>

        <div className="card mt-4">
          <div className="card-body">
            <h3>Key Points</h3>
            <ul>
              <li>Built-in methods (split, reverse, join) are most readable</li>
              <li>For loop provides better performance for very long strings</li>
              <li>Recursion is elegant but can cause stack overflow with large strings</li>
              <li>Two pointers approach is efficient for in-place reversal</li>
              <li>Consider readability vs performance based on use case</li>
              <li>strings are immutable in JavaScript</li>
              <li>Each method has trade-offs in terms of code clarity and speed</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

