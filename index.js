Question:01
var ch = prompt("Enter a character");

var code = ch.charCodeAt(0);

if (code >= 48 && code <= 57) {
    console.log("");
}
else if (code >= 65 && code <= 90) {
    console.log("Uppercase Letter");
}
else if (code >= 97 && code <= 122) {
    console.log("Lowercase Letter");
}


// Question:02

// var num1 = parseInt(prompt("Enter first number"));
// var num2 = parseInt(prompt("Enter second number"));

// if (num1 > num2) {
//     console.log(num1 + " is greater");
// }
// else if (num2 > num1) {
//     console.log(num2 + " is greater");
// }
// else {
//     console.log("Both numbers are equal");
// }


// Question:03

// var num = Number(prompt("Enter a number"));

// if (num > 0) {
//     console.log("Positive");
// }
// else if (num < 0) {
//     console.log("Negative");
// }
// else {
//     console.log("Zero");
// }


// Question:04

// var ch = prompt("Enter a character");

// if (ch == "a" || ch == "e" || ch == "i" || ch == "o" || ch == "u" ||
//     ch == "A" || ch == "E" || ch == "I" || ch == "O" || ch == "U") {
//     console.log(true);
// }
// else {
//     console.log(false);
// }


// Question:05

// var correctPassword = "12345";

// var password = prompt("Enter your password");

// if (password == "") {
//     console.log("Please enter your password");
// }
// else if (password == correctPassword) {
//     console.log("Correct! The password you entered matches the original password");
// }
// else {
//     console.log("Incorrect password");
// }

// Question:06

// var greeting;
// var hour = 13;

// if (hour < 18) {
//     greeting = "Good day";
// }
// else {
//     greeting = "Good evening";
// }

// console.log(greeting);


// Question:07

// var time = parseInt(prompt("Enter time in 24 hours format"));

// if (time >= 0 && time < 1200) {
//     console.log("Good morning");
// }
// else if (time >= 1200 && time < 1700) {
//     console.log("Good afternoon");
// }
// else if (time >= 1700 && time < 2100) {
//     console.log("Good evening");
// }
// else if (time >= 2100 && time <= 2359) {
//     console.log("Good night");
// }
// else {
//     console.log("Invalid time");
// }