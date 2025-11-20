let fruits = ["Mango", "Apple", "Grapes", "PineApple"];
console.log("Original fruits array:", fruits);
console.log("Array length:", fruits.length);

// Array Methods - Adding Elements
fruits.push("Orange");  // Adds to end
console.log("After push:", fruits);

fruits.unshift("Banana");  // Adds to beginning
console.log("After unshift:", fruits);

// Array Methods - Removing Elements
fruits.pop();  // Removes from end
console.log("After pop:", fruits);

fruits.shift();  // Removes from beginning
console.log("After shift:", fruits);

// Array Methods - Finding Elements
console.log("Index of Apple:", fruits.indexOf("Apple"));
console.log("Includes Grapes?", fruits.includes("Grapes"));

// Array Methods - Transformation
let numbers = [1, 2, 3, 4, 5];

// Map - transforms each element
let doubled = numbers.map(num => num * 2);
console.log("Doubled numbers:", doubled);

// Filter - creates new array with elements that pass test
let evenNumbers = numbers.filter(num => num % 2 === 0);
console.log("Even numbers:", evenNumbers);

// Reduce - reduces array to single value
let sum = numbers.reduce((acc, curr) => acc + curr, 0);
console.log("Sum of numbers:", sum);

// Array Methods - Sorting
let mixedNumbers = [5, 2, 8, 1, 9];
mixedNumbers.sort((a, b) => a - b);  // Ascending order
console.log("Sorted numbers:", mixedNumbers);

// Array Methods - Slicing and Splicing
let colors = ["Red", "Green", "Blue", "Yellow", "Purple"];
let slicedColors = colors.slice(1, 3);  // Gets elements from index 1 to 2
console.log("Sliced colors:", slicedColors);

colors.splice(1, 2, "Orange", "Pink");  // Removes 2 elements from index 1 and adds new elements
console.log("After splice:", colors);

// Array Methods - Joining
let joinedColors = colors.join(" - ");
console.log("Joined colors:", joinedColors);

// Array Methods - Finding
let scores = [85, 92, 78, 95, 88];
let highScore = scores.find(score => score > 90);
console.log("First score above 90:", highScore);

// Array Methods - Some and Every
let allPassing = scores.every(score => score >= 60);
console.log("All scores passing?", allPassing);

let anyExcellent = scores.some(score => score >= 95);
console.log("Any excellent scores?", anyExcellent);

// Array Methods - Flat and FlatMap
let nestedArray = [1, 2, [3, 4, [5, 6]]];
let flattened = nestedArray.flat(2);  // Flattens 2 levels deep
console.log("Flattened array:", flattened);

// Array Methods - Array.from
let stringToArray = Array.from("Hello");
console.log("String to array:", stringToArray);

// Array Methods - Spread Operator
let arr33 = [1, 2, 3];
let arr2 = [4, 5, 6];
let combined = [...arr33, ...arr2];
console.log("Combined arrays:", combined);

// Array Methods - Destructuring
let [first, second, ...rest] = combined;
console.log("First element:", first);
console.log("Second element:", second);
console.log("Rest of elements:", rest);

// Array Methods - Reverse
let original = [1, 2, 3, 4, 5];
let reversed = [...original].reverse();
console.log("Original array:", original);
console.log("Reversed array:", reversed);

// Array Methods - Fill
let filledArray = new Array(5).fill(0);
console.log("Filled array:", filledArray);

// Array Methods - FindIndex
let index = scores.findIndex(score => score > 90);
console.log("Index of first score above 90:", index);

let data = ["Santhu",199,true,'g',null,{name: "mahesh"}];
console.log(data);
let myArr=[2,4,67,98];
let arr=myArr.map(num=> num*2);
console.log(arr);
 

let myArr1=[2,4,67,98];
let arr1=myArr.map(num=> num*2);
console.log(arr1);
 
 
let data1 = [1,3,4,6,44,6,4,46,235,55,633];
data.push(45);
data.shift
console.log(data1);
 