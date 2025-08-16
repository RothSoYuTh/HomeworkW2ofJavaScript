// 1: Function with Parameters and Return Value
// TODO:
// 1. Create a function called addNumbers that takes two numbers
// 2. Return the sum of those two numbers
// 3. Call the function with any numbers and print the result
function addNumbers( a, b){
    return (a+b);
}
let result1 = addNumbers(1, 2);
console.log(result1);
//Arrow functoion
const addNumbers = (a,b) => {
    return (a+b);
}
let result2 = addNumbers(1, 2);
console.log(result2);

// 2: Function without Parameters but with Return Value
// TODO:
// 1. Create a function called getRandomNumber that returns a random number between 1 and 10
// 2. Print the returned number
function  getRandomNumber(){
    let random =  (Math.floor(Math.random()*10)+1);
    return random;
}
console.log(getRandomNumber());
//Arrow
let getRandomNumber = () => {
   let random =  (Math.floor(Math.random()*10)+1);
   return random;
}
console.log(getRandomNumber());

// 3: Function with Parameters and No Return Value
// TODO:
// 1. Create a function called greetUser that takes a name as a parameter
// 2. Print "Hello, <name>!"
// 3. Call the function with any name
function greetUser(name){
    console.log("Hello "+name+"!");
}
greetUser("Bebebababuue");
//Arrow
let greetUser = (name) => {
    console.log("Hello! "+ `${name}`);
}
greetUser("Bacelona");

// 4: Function that Calculates and Returns an Average
// TODO:
// 1. Create a function called calculateAverage that takes an array of numbers
// 2. Calculate the average and return it
// 3. Call the function with an array of numbers and print the result
let arr = [1,2,3,4,5,6,7,8,9,10];
function calculateAverage(arr){
    let sum=0;
    let i=0;
    let average=0;
    while(i<arr.length){
        sum += arr[i];
        i++;
    }
    average = sum / arr.length;
    return average;
}
console.log(calculateAverage(arr));
//Arrow
const arr1 = [1,2,3,4,5,6,7,8,9,10];
let calculateAverage = (arr) => {
    let sum = 0;
    for (index of arr1){
        sum += value;
     
    }
    
    average = sum / arr1.length;
    return average;
}

    console.log(calculateAverage(arr1));
    

// 5: Function with Default Parameters
// TODO:
// 1. Create a function called multiply that takes two numbers
// 2. If the second number is not provided, it should default to 2
// 3. Return the multiplication result
// 4. Call the function twice: once with two numbers and once with one number
function multifly(a,b=2){
    let result = (a*b);
    return result;
}
console.log(multifly(2,4));
console.log(multifly(2));

//Arrow
let multifly = (a,b=2) => {
    return ( a * b);
}
console.log(multifly(2,4));
console.log(multifly(2));

