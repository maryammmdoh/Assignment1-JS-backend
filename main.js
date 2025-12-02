// A.Part 1: Coding Questions

/*
    1. Convert the string "123" to a number and add 7. --> 
    Output Example: 130
*/

// const str = "123";
// const num = 7;
// const strToNum = Number(str);
// const result = strToNum + num;
// console.log(result);

///////////////////////////////////////////////////////////////////////////////////////////
/*
    2. Check if the given variable is falsy and return "Invalid" if it is.
    Input Example: 0
    Output Example: "Invalid"
*/

// falsy values: false, 0, "", null, undefined, NaN

// const value = 0;
// if (!value) {
//     console.log("Invalid");
// } else {
//     console.log("valid");
// }

///////////////////////////////////////////////////////////////////////////////////////////

/*
    3.Use for loop to print all numbers between 1 and 10, skipping even numbers using continue
    Output Example:1, 3, 5, 7, 9
*/

// console.log("Odd Numbers from 0 to 10:");
// for (let i = 0; i <= 10; i++) {
//     if(i % 2 == 0) {
//         continue
//     } else {
//         console.log(i);
//     }
// }

///////////////////////////////////////////////////////////////////////////////////////////

/*
    4. Create an array of numbers and return only the even numbers using filter method.
    Input Example: [1, 2, 3, 4, 5]
    Output Example: [2,4]
*/

// const arr = [1, 2, 3, 4, 5];
// const even = arr.filter((value) => {
//     return value % 2 === 0;
// });
// console.log(even);

///////////////////////////////////////////////////////////////////////////////////////////

/*
    5. Use the spread operator to merge two arrays, then return the merged array.
    Input Example: [1, 2, 3], [4, 5, 6]
    Output Example: [1, 2, 3, 4, 5, 6]
*/

// const arr1 = [1, 2, 3];
// const arr2 = [4, 5, 6];
// const mergedArray = [...arr1, ...arr2];
// console.log(mergedArray);

///////////////////////////////////////////////////////////////////////////////////////////

/*
    6. Use a switch statement to return the day of the week given a number (1 = Sunday …., 7 = Saturday).
    Input Example: 2
    Output Example: “Monday”
*/

// const key = 2;
// switch (key) {
//     case 1:
//         console.log("Sunday");
//         break;
//     case 2:
//         console.log("Monday");
//         break;
//     case 3:
//         console.log("Tuesday");
//         break;
//     case 4:
//         console.log("Wednesday");
//         break;
//     case 5:
//         console.log("Thursday");
//         break;
//     case 6:
//         console.log("Friday");
//         break;
//     case 7:
//         console.log("Saturday");
//         break;
//     default:
//         console.log("Enter numbers from 1 to 7 only");
//         break;
// }

///////////////////////////////////////////////////////////////////////////////////////////

/*
    7. Create an array of strings and return their lengths using map method.
    Input: ["a", "ab", "abc"]
    Output Example: [1, 2, 3]
*/

// const arr = ["a", "ab", "abc"];
// // output the value of each element
// const element = (value) => value;
// console.log(element(arr));

// const lengths = arr.map(element => element.length);
// console.log(lengths);

///////////////////////////////////////////////////////////////////////////////////////////
/*
    8. Write a function that checks if a number is divisible by 3 and 5.
    Input Example: 15
    Output Example: “Divisible by both”
*/

// function checkDivisibility(num) {
//     if (num % 3 === 0 && num % 5 === 0) {
//         return "Divisible by both";
//     } else {
//         return "Not Divisible by both";
//     }
// }
// console.log(checkDivisibility(15)); // Output: Divisible by both
// console.log(checkDivisibility(10)); // Output: Not Divisible by both

///////////////////////////////////////////////////////////////////////////////////////////
/*
    9. Write a function using arrow syntax to return the square of a number 
    Input Example: 5
    Output Example: 25
*/

// sqrfn = (num) => num * num;
// console.log(sqrfn(5));

///////////////////////////////////////////////////////////////////////////////////////////

/*
    10. Write a function that destructures an object to extract values and returns a formatted string. (0.5 Grade)
    Input Example: const person = {name: 'John', age: 25}
    Output Example: 'John is 25 years old'
*/

// const person = {
//     userName: 'John',
//     age: 25
// }
// const {userName , age} = person;
// const fullSentence = `${userName} is ${age} years old.`
// console.log(fullSentence);

///////////////////////////////////////////////////////////////////////////////////////////

/*
    11. Write a function that accepts multiple parameters (two or more) and returns their sum.
    Input Example: 1, 2, 3, 4, 5
    Output Example: 15
*/

// function sum (...values) {
//     let sum = 0;
//     for (let i = 0; i < values.length; i++) {
//         sum += values[i];
//     }
//     return sum;
// }
// const total = sum(1,2,3,4,5);
// console.log(total);

///////////////////////////////////////////////////////////////////////////////////////////

/*
    12. Write a function that returns a promise which resolves after 3 seconds with a 'Success' message.
    Output Example: “Success”
*/

// function fun1() {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             resolve("Success");
//         }, 3000);
//     });
// }

// fun1().then((message) => {
//     console.log(message);
// });

///////////////////////////////////////////////////////////////////////////////////////////

/*
    13. Write a function to find the largest number in an array.
    Input Example: [1, 3, 7, 2, 4]
    Output Example: 7
*/

// const arr = [1, 3, 7, 2, 4];
// function findTheLargestNumber(arr) {
//     let largest = 0;
//     for (let i = 0; i < arr.length; i++) {
//         if (arr[i] > largest) {
//             largest = arr[i];
//         }
//     }
//     return largest;
// }
// console.log(findTheLargestNumber(arr));

///////////////////////////////////////////////////////////////////////////////////////////
/*
    14. Write a function that takes an object and returns an array containing only its keys.
    Input Example: name: "John", age: 30}
    Output Example: ["name", "age"]
*/  

// const user = {
//     userName : "john",
//     age : 30,
// }
// const keysArray = Object.keys(user);
// console.log(keysArray);

///////////////////////////////////////////////////////////////////////////////////////////
/*
    15. Write a function that splits a string into an array of words based on spaces.
    Input: "The quick brown fox"
    Output: ["The", "quick", "brown", "fox"]
*/

// const str = "The quick brown fox";
// const wordsArray = str.split(" ");
// console.log(wordsArray);

// Alternative solution without using the split method with functions:

// function splitWords(str) {
//   let words = [];
//   let currentWord = "";
//   let index = 0;

//   for (let i = 0; i < str.length; i++) {
//     let ch = str[i];

//     if (ch === " ") {
//       if (currentWord.length > 0) {
//         words[index] = currentWord;
//         index++;
//         currentWord = "";
//       }
//     } else {
//       currentWord += ch;
//     }
//   }

//   if (currentWord.length > 0) {
//     words[index] = currentWord;
//   }

//   return words;
// }
// console.log(splitWords("The quick brown fox"));

////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

// B. Part 2: Essay Questions

/* 
    1. What is the difference between forEach and for...of? When would you use each? 
    --------------------------------------------------------------------------------

    forEach:
    - It is used to iterate over each element in an array and perform a specified action on each element.
    - It work in parallel way not like for loop that work in sequential way so we do not use await inside forEach
    because it will not wait for the previous iteration to complete before moving to the next one.
    - Also there is no break statement in forEach to stop the loop like for loop
    - It does not return a new array;
    - It is specifically designed for arrays.

    for...of:
    - for...of is a loop construct that allows you to iterate over iterable objects.
    - It can be used with break and continue statements to control the loop.
    - element contains [index, value]
        for (const [index, value] of array.entries()) {
            console.log(`Index: ${index}, Value: ${value}`);
    }

    
    Use
    - Use forEach when you want to perform an action for each element in an array without needing to break out of the loop.
    - Use for...of when you need more control over the iteration process, such as breaking out of the loop or iterating over different types of iterable objects.

*/

///////////////////////////////////////////////////////////////////////////////////////////

/* 
    2. What is hoisting and what is the Temporal Dead Zone (TDZ)? Explain with examples. 
    ------------------------------------------------------------------------------------

    Hoisting:
    - Hoisting means that variable and function declarations are moved to the top of their containing scope during the compilation phase before the code is executed.
    - example:
        function hoistingExample() {
            console.log(a); // undefined due to it is declared with var a; did not initialize yet , variable a here is empty in memory but declared    
            var a = 5;
            console.log(a); // 5
        }
        hoistingExample();

    Temporal Dead Zone (TDZ):    
    // Temporal dead zone (TDZ) is a behavior in JavaScript where variables declared with let and const cannot be accessed before their declaration within their scope. 
    // This period between the start of the block and the variable declaration is known as the temporal dead zone. Accessing the variable during this time results in a ReferenceError.
    // example:
        function temporalDeadZoneExample() {
            // console.log(d); // ReferenceError: Cannot access 'd' before initialization
            let d = 20;
            console.log(d); // 20
        }
        temporalDeadZoneExample();
*/


///////////////////////////////////////////////////////////////////////////////////////////

/* 
    3. What are the main differences between == and ===? 
    ----------------------------------------------------

    - The main difference between == and === is that == performs type conversion before comparison, 
    while === does not perform type conversion and checks for both value and type equality.
    - Example of == (loose equality):
        console.log(5 == '5'); // true, because '5' is converted to number 5 before comparison
    - Example of === (strict equality):
        console.log(5 === '5'); // false, because the types are different (number vs string)
*/

///////////////////////////////////////////////////////////////////////////////////////////

/* 
    4. Explain how try-catch works and why it is important in async operations.
    --------------------------------------------------------------------------

    - try-catch is a mechanism in JavaScript used for error handling. It allows you to write code that may potentially throw an error within the try block,
    and if an error occurs, the control is transferred to the catch block where you can handle the error gracefully.
    - It is important in async operations because asynchronous code can often lead to unexpected errors, and using try-catch helps to manage these errors without crashing the entire application.
    also it helps in debugging by providing a way to log or respond to errors that occur during async operations.

    - Example:
        function one1 () {
            return new Promise((resolve, reject) => {
                setTimeout(() => {  
                    console.log("one");
                    resolve(1);
                    reject("Error in one1");
                }, 1000);
            });     
        }
        async function executeFunctions() {
            try {
                await one1();
            } catch (error) {
                console.error("Error occurred:", error);
            }
            
        }
        executeFunctions();
*/


///////////////////////////////////////////////////////////////////////////////////////////

/* 
    5. What’s the difference between type conversion and coercion? Provide examples of each. 
    ----------------------------------------------------------------------------------------

    - Type conversion You intentionally convert a value from one data type to another using a function or method.
    - Example of type conversion:
        const strNum = "123";
        const num = Number(strNum);
        console.log(num); // 123 (number)

    - Type coercion is The programming language automatically converts the type behind the scenes when needed.
    - Example of type coercion:
        const strNum = "123";
        const result = strNum + 7;
        console.log(result); // "1237" (string) - here 7 is coerced to string and concatenated
*/

