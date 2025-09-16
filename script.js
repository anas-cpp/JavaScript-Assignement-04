// Chapter 17 to 20 



// Question 01

// var multiArray = [[], [], [], []];

// multiArray[0].push(1, 2, 3);
// multiArray[1].push("Apple", "Samsung");
// multiArray[2].push(true, false);
// multiArray[3].push([10, 20], [30, 40]);

// console.log(multiArray);

// Question 02

// var matrix = [
//     [0, 1, 2, 3],
//     [1, 0, 1, 2],
//     [2, 1, 0, 1]
// ];

// console.log(matrix);

// for (var i = 0; i < matrix.length; i++) {
//     document.write(matrix[i].join(" ") + "<br>");
// }

// Question 03

// for (var i = 1; i <= 10; i++) {
//     document.write(i + "<br>");
// }

// Question 04

// var tableNumber = +prompt("Enter a number to show its multiplication table:");
// var tableLength = +prompt("Enter length of multiplication table:");

// document.write("<h3>Multiplication Table of " + tableNumber + "</h3>");
// for (var i = 1; i <= tableLength; i++) {
//     document.write(tableNumber + " x " + i + " = " + (tableNumber * i) + "<br>");
// }

// Question 05

// var fruits = ["apple", "banana", "mango", "orange", "strawberry"];

// document.write("<h3>Fruits List</h3>");
// for (var i = 0; i < fruits.length; i++) {
//     document.write(fruits[i] + "<br>");
// }

// Question 06

// document.write("<h3>a. Counting:</h3>");
// for (var i = 1; i <= 15; i++) {
//     document.write(i + ", ");
// }

// document.write("<h3>b. Reverse counting:</h3>");
// for (var i = 10; i >= 1; i--) {
//     document.write(i + ", ");
// }

// document.write("<h3>c. Even:</h3>");
// for (var i = 0; i <= 20; i += 2) {
//     document.write(i + ", ");
// }

// document.write("<h3>d. Odd:</h3>");
// for (var i = 1; i <= 19; i += 2) {
//     document.write(i + ", ");
// }

// document.write("<h3>e. Series:</h3>");
// for (var i = 2; i <= 20; i += 2) {
//     document.write(i + "k, ");
// }

// Question 07

// var A = ["cake", "apple pie", "cookie", "chips", "patties"];

// var userInput = prompt("Welcome to ABC Bakery. What do you want to order?").toLowerCase();

// var found = false;

// for (var i = 0; i < A.length; i++) {
//     if (A[i] === userInput) {
//         found = true;
//         break;
//     }
// }

// if (found) {
//     alert(userInput + " is available at index " + i + " in our bakery.");
// } else {
//     alert("We are sorry. " + userInput + " is not available in our bakery.");
// }

// Question 08

// var A = [24, 53, 78, 91, 12];

// var largest = A[0];

// for (var i = 1; i < A.length; i++) {
//     if (A[i] > largest) {
//         largest = A[i];
//     }
// }

// document.write("Array items: " + A + "<br>");
// document.write("The largest number is: " + largest);

// Question 09

// var A = [24, 53, 78, 91, 12];

// var smallest = A[0];

// for (var i = 1; i < A.length; i++) {
//     if (A[i] < smallest) {
//         smallest = A[i];
//     }
// }

// document.write("Array items: " + A + "<br>");
// document.write("The smallest number is: " + smallest);

// Question 10

// for (var i = 1; i <= 100; i++) {
//     if (i % 5 === 0) {   // check karega ke number 5 ka multiple hai ya nahi
//         document.write(i + "<br>");
//     }
// }




// Chapter 21 - 25



// Question 01

// var firstName = prompt("Enter your first name:");
// var lastName = prompt("Enter your last name:");

// var fullName = firstName + " " + lastName;  

// alert("Hello, " + fullName + "! Welcome 😊");


// Question 02

// var mobileModel = prompt("Enter your favorite mobile phone model:");
// var length = mobileModel.length;

// document.write("Your favorite mobile phone model is: " + mobileModel + "<br>");
// document.write("Length of string: " + length);

// Question 03

// var word = "Pakistani";
// var index = word.indexOf("n");

// document.write("String: " + word + "<br>");
// document.write("Index of 'n': " + index);

// Question 04

// var word = "Hello World";
// var lastIndex = word.lastIndexOf("l");

// document.write("String: " + word + "<br>");
// document.write("Last index of 'l': " + lastIndex);

// Question 05

// var word = "Pakistani";
// var charAtIndex3 = word.charAt(3);

// document.write("String: " + word + "<br>");
// document.write("Character at 3rd index: " + charAtIndex3);

// Question 06

// var firstName = prompt("Enter your first name:");
// var lastName = prompt("Enter your last name:");

// var fullName = firstName.concat(" ", lastName);

// document.write("Hello " + fullName + "! Welcome!");

// Question 07

// var city = "Hyderabad";
// var newCity = city.replace("Hyder", "Islam");

// document.write("City: " + city + "<br>");
// document.write("After replacement: " + newCity);

// Question 08

// var message = "Ali and Sami are best friends. They play cricket and football together.";

// var newMessage = message.replace(/and/g, "&");

// document.write("Message: " + message + "<br>");
// document.write("After replacement: " + newMessage);

// Question 09

// var str = "472";
// var num = Number(str);

// document.write("Value: " + str + "<br>");
// document.write("Type: " + typeof str + "<br><br>");

// document.write("Value: " + num + "<br>");
// document.write("Type: " + typeof num);

// Question 10

// var userInput = prompt("Enter any text:");   // User se input lena
// var upperCaseInput = userInput.toUpperCase(); // Uppercase mein convert karna

// document.write("User Input: " + userInput + "<br>");
// document.write("Upper Case: " + upperCaseInput);
