// Example 1: Primitives (copied by VALUE)
// When you change 'a', 'b' does NOT change
let a = 20 
let b = a 
a = 30 
//console.log('Primitives:', a, b) // 30, 20 - b stays 20

//console.log('---')

// Example 2: Objects (copied by REFERENCE)
// When you change 'a', 'b' ALSO changes (they point to same object)
let objA = { value: 20 }
let objB = objA
objA.value = 30
//console.log('Objects:', objA.value, objB.value) // 30, 30 - both changed!

//console.log('---')

// Example 3: Arrays (also copied by REFERENCE)
let arrA = [1, 2, 3]
let arrB = arrA
arrA[0] = 100
//console.log('Arrays:', arrA, arrB) // Both show [100, 2, 3]

//console.log('---')

// Example 4: Nested objects
let nestedA = { user: { name: 'John', age: 20 } }
let nestedB = nestedA
nestedA.user.age = 30
//console.log('Nested objects:', nestedA.user.age, nestedB.user.age) // Both 30

//console.log('---')

// Example 5: To create a COPY (not reference), use spread operator or Object.assign
let original = { value: 20 }
let copy = { ...original } // Creates a new object
original.value = 30
//console.log('Copy (spread):', original.value, copy.value) // 30, 20 - copy unchanged

let arrOriginal = [1, 2, 3]
let arrCopy = [...arrOriginal] // Creates a new array
arrOriginal[0] = 100
//console.log('Copy (spread):', arrOriginal, arrCopy) // [100, 2, 3], [1, 2, 3]


const users = [
    { name: "John", joined: 2018 },
    { name: "Sara", joined: 2021 },
    { name: "Mike", joined: 2019 },
  ];
  // Output: Only users joined < 2020
  
  const result = users.filter(u => u.joined < 2021);
  //console.log("Q.1",result)
  
  const arr = ["a", "b", "a", "c", "b", "a"];
  // Output: ["a", "b", "c"]
  const result2 = [...new Set(arr)]
  //console.log("Q.2",result2)
  
  const products = [
    { name: "Apple", category: "Fruit" },
    { name: "Banana", category: "Fruit" },
    { name: "Carrot", category: "Vegetable" },
  ];
  // Output:
  // {
  //   Fruit: ["Apple", "Banana"],
  //   Vegetable: ["Carrot"]
  // }
  
  const result3 = products.reduce((acc, product) => {
    // If the category doesn't exist in accumulator, create an empty array
    if (!acc[product.category]) {
      acc[product.category] = [];
    }
    // Push the product name into the category array
    acc[product.category].push(product.name);
    return acc;
  }, {});
  
  //console.log("Q.3",result3);
  
  const words = ["hi", "yes", "hi", "hi", "no"];
  // Output: { hi: 3, yes: 1, no: 1 }
  
  const result4 = words.reduce((acc, words) => {
      acc[words] = (acc[words] || 0) + 1;
      return acc;
  }, {});
  //console.log("Q.4", result4);
  
  const users1 = [
    { name: "John", email: "john@gmail.com" },
    { name: "Sara", email: "sara@gmail.com" },
  ];
  // Output using `.find()`
  const result5 = users1.find(u => u.email == "sara@gmail.com")
  //console.log("Q.5", result5);
  
  const nums = [10, 20, 30, 40, 50];
  // Steps:
  // 1. Find average
  // 2. Return all numbers > avg
  const sum = nums.reduce((num, currentvalue) => num + currentvalue, 0);
  const avg = sum/nums.length;
  const result6 = nums.filter(n => n > avg)
  //console.log("Q.6",result6)
  
  const products1 = [
    { name: "Laptop", price: 1000 },
    { name: "Phone", price: 500 },
    { name: "Watch", price: 200 },
  ];
  // Output sorted arrays
  const mapping = products1.filter(p => p.price)
  //console.log("Product", mapping)
  const result7 = mapping.sort((a, b) => a - b);
  const ascending = [...products1].sort((a, b) => a.price - b.price);
  const descending = [...products1].sort((a, b) => b.price - a.price);
  
  //console.log("Q.7 - accending",ascending);
  //console.log("Q.7 - decending",descending);
  
  // //console.log("Q.7",result7)
  
  const arr1 = [1, [2, 3], [4, [5]]];
  // Output: [1, 2, 3, 4, 5]
  
  const result8 = arr1.flat();
  const result8a = arr1.flat(Infinity);
  //console.log("Q.8. First level",result8);
  //console.log("Q.8. All any Level", result8a);
  
  const users2 = [
    { id: 1, name: "John" },
    { id: 2, name: "Sara" },
    { id: 1, name: "John Duplicate" },
  ];
  // Output: unique users by id
  // const result9 = [...new Set(users2)]
  const result9 = Object.values(
    users2.reduce((acc, user) => {
      acc[user.id] = user;
      return acc;
    }, {})
  );
  //console.log("Q.9",result9)
  
  
  const users3 = [
    { id: 1, name: "John" },
    { id: 2, name: "Sara" }
  ];
  // Output:
  // {
  //   1: { id: 1, name: "John" },
  //   2: { id: 2, name: "Sara" }
  // }
  const result10 = users3.reduce((u) => {
      //console.log("Q.10 ",u)
  })
  
  
  // Advance level 
  
  const users11 = [
    { id: 1, name: "John" },
    { id: 2, name: "Sara" },
    { id: 1, name: "John Duplicate" },
    { id: 3, name: "Mike" }
  ];
  // Output:
  // [
  //   { id: 1, name: "John" },
  //   { id: 2, name: "Sara" },
  //   { id: 3, name: "Mike" }
  // ]
  
  const result11 = users11.filter((obj, index, self) => 
      index === self
  )
  console.log(result11)

  const name = 'Nayan'

  function rev(name){
    let reversed = ''
    for(let i = name.length - 1; i >= 0; i--){
      reversed += name[i];
    }
    console.log(reversed);
  }
  rev(name)
  

  let a1 = { a:1};

  let b1 = a1

  b1.a = 2
  console.log(a1)

  