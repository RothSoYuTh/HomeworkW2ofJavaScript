//Ex for Array-Method
//Group-10 JavaScript Week2

// 1: Add and Remove Fruits
let fruits = ['apple', 'banana'];
fruits.push("mango");
let removedFruits=fruits.pop();
console.log(removedFruits);
console.log(fruits);
// TODO: 
// 1. Add "mango" to the end
// 2. Remove the last fruit and store it in a variable
// 3. Print the removed fruit and the updated array

// 2: Insert at Beginning
let colors = ['red', 'green'];
colors.unshift('blue', 'yellow ');
let removedFirst = colors.shift();
console.log(removedFirst);
console.log(colors);
// TODO: 
// 1. Add "blue" and "yellow" to the beginning
// 2. Remove the first element and store it in a variable
// 3. Print the removed color and the updated array

// 3: Join Fruits into String
fruits = ['apple', 'banana', 'orange'];
let join = fruits.join("-");
console.log(join);
// TODO: 
// 1. Join all fruits into a single string separated by " - "
// 2. Print the string

// 4:  Replace Middle Elements
let numbers = [1, 2, 3, 4, 5];
numbers.splice(1,2,99,100);
console.log(numbers);

// ++numbers.splice(2,2 ,100,100);
// console.log(numbers);
// TODO:
// 1. Use splice() to replace 2nd and 3rd elements with 99 and 100
// 2. Print the updated array

// 5: Combine and Sort
let arr1 = ['banana', 'apple'];
let arr2 = ['mango', 'pear'];

let combineArr = arr1.concat(arr2);
combineArr.sort();
console.log(combineArr);
// TODO:
// 1. Combine arr1 and arr2 into one array
// 2. Sort the combined array alphabetically
// 3. Print the sorted array

// 6: Flatten and Reverse
let nested = [1, [2, [3, 4]], 5, [6, 7]];
let flatArr = nested.flat(2);
console.log(flatArr);
// TODO:
// 1. Flatten the array completely
// 2. Reverse the flattened array
// 3. Print the final array
