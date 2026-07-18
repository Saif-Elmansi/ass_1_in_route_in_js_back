// 1. Convert the string "123" to a number
// let str = "123";
// let number = Number(str);
// console.log(number);


// 2. Check if a variable is falsy
// let value = 0;

// if (!value) {
//   console.log("Invalid");
// }


// 3. Print all numbers between 1 and 10, skipping even numbers
// for (let i = 1; i <= 10; i++) {
//   if (i % 2 === 0) {
//     continue;
//   }

//   console.log(i);
// }

// 4. Return only the even numbers using filter()
// let numbers = [1, 2, 3, 4, 5];

// let evenNumbers = numbers.filter((number) => number % 2 === 0);

// console.log(evenNumbers); 

// 5. Merge two arrays using the spread operator
// let arr1 = [1, 2, 3];
// let arr2 = [4, 5, 6];

// let mergedArray = [...arr1, ...arr2];

// console.log(mergedArray); 

// 6. Return the day of the week using switch
// let dayNumber = 2;

// switch (dayNumber) {
//   case 1:
//     console.log("Sunday");
//     break;
//   case 2:
//     console.log("Monday");
//     break;
//   case 3:
//     console.log("Tuesday");
//     break;
//   case 4:
//     console.log("Wednesday");
//     break;
//   case 5:
//     console.log("Thursday");
//     break;
//   case 6:
//     console.log("Friday");
//     break;
//   case 7:
//     console.log("Saturday");
//     break;
//   default:
//     console.log("Invalid day");
// }




// 7. Return string lengths using map()
// let words = ["a", "ab", "abc"];

// let lengths = words.map((word) => word.length);

// console.log(lengths);


// 8. Check if a number is divisible by 3 and 5
// function checkDivisibility(number) {
//   if (number % 3 === 0 && number % 5 === 0) {
//     return "Divisible by both";
//   } else {
//     return "Not divisible by both";
//   }
// }

// console.log(checkDivisibility(15));

// 9. Write a function using arrow syntax
// const square = (number) => number * number;

// console.log(square(5)); // 25





// 10.Write a function that destructures
// function getPersonInfo(person) {
//   const { name, age } = person;

//   return `${name} is ${age} years old`;
// }

// console.log(getPersonInfo({ name: "John", age: 25 }));



// 11.Write a function that accepts multiple parameters

// function sum(...numbers) {
//   return numbers.reduce((total, number) => total + number, 0);
// }

// console.log(sum(1, 2, 3, 4, 5));



// 12. Write a function that returns a promise

// function getSuccess() {
//   return new Promise((resolve) => {
//     setTimeout(() => {
//       resolve("Success");
//     }, 3000);
//   });
// }

// getSuccess().then((message) => {
//   console.log(message); 
// });






//13. Write a function to find the largest number
// function findLargest(numbers) {
//   return Math.max(...numbers);
// }

// console.log(findLargest([1, 3, 7, 2, 4]));




// 14. Write a function that takes an object and returns an array containing only its keys.
// function getObjectKeys(object) {
//   return Object.keys(object);
// }

// console.log(getObjectKeys({ name: "John", age: 30 }));




// 15. Write a function that splits a string
// function splitWords(sentence) {
//   return sentence.split(" ");
// }

// console.log(splitWords("The quick brown fox"));

/// B. Part 2: Essay Questions

// 1. forEach vs for...of
// forEach executes a function for every array element. for...of gives more control over the loop and allows using break and continue.
/** ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- */
// 2. Hoisting and TDZ

// Hoisting means JavaScript moves declarations to the top of their scope.
// console.log(x); // undefined
// var x = 10;

// TDZ (Temporal Dead Zone) is the period when let and const variables cannot be accessed before their declaration.
// console.log(x); // Error
// let x = 10;
/** ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- */


// 3. == vs ===
// == compares values and performs type conversion
// === compares both value and data type
/** ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- */





// 4. try-catch

// try contains code that may cause an error, while catch handles the error.
// It is important in asynchronous operations to handle rejected Promises and errors, such as failed API requests.
/** ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- */

// 5. Type Conversion vs Type Coercion

// Type Conversion: Explicitly changing a type by the programmer.

// Number("123"); // 123
// "5" + 2; // "52"