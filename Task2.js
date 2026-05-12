//Task 1 – Predict the Output
console.log("10" + 5)//"10" is a string, so it converts 5 into a string and joins them together to give "105"
console.log(10 + true)//10 is a number and true is treated as 1, so both are added together to give 11.
console.log(false + null)//false becomes 0 and null is also 0 in JavaScript.
// When both values are added, 0 + 0 .gives the output is  "0".
console.log("Hello" + undefined)//undefined is converted into a string when combined with another string.
// So it becomes "Helloundefined"
console.log([1,2] + 5)//1,25

//Task 2.Implicit Type Casting
// Create examples for:
// String + Number
console.log("45"+6)
// Boolean + Number
console.log(true+6)
// Array + String
console.log([3,6,8]+"hello")
// Object + Number
console.log({j:8}+6)
// Null + Number
console.log(null+8)

// Task 3 – Explicit Type Casting
// Convert the following into Number:
// "500"
console.log(Number(500))
// true
console.log(Number(true))
// false
console.log(Number(false))
// null
console.log(Number(null))
// "abc"
console.log(Number("abc"))
// [100]
console.log(([100]))


// Task 4 – Boolean Constructor
// Check whether below values are true or false using Boolean().

// ""
console.log(Boolean(""))
// "javascript"
console.log(Boolean("javascript"))
// 0
console.log(Boolean(0))
// 1
console.log(Boolean(1))
// null
console.log(Boolean(null))
// undefined
console.log(Boolean(undefined))
// []
console.log(Boolean([]))
// {}
console.log(Boolean({}))



// Task 5 – Student Pass or Fail
// Take one variable:
let mark = 45
 if(mark>35){
    console.log("pass")
 }
    else{
     console.log("fail")
}


// Task 6 – Voting Eligibility
let age = 16
if (age >= 18) {
    console.log("Eligible")
} else {
    console.log("Not Eligible")
}

// Tasks7.Task Greatest Number
// Find greatest among 3 numbers using if else if.
let a = 50
let b = 80
let c = 30

if (a > b && a > c) {
    console.log(a)
} 
else if (b > c) {
    console.log(b)
}
 else {
    console.log(c)
}


// Task 8 – Traffic Light System
// Using switch statement:
let signal = "red"

switch (signal) {
    case "red":
       
        break

    case "yellow":
        console.log("ready")
        break

    case "green":
        console.log("go")
        break
}


// Task 9 – Login System
let username = "admin"
let password = "1234"

if (username == "admin") {
    if (password == "1234") {
        console.log("Login Success")
    }
     else {
        console.log("Invalid Login")
    }
}
 else {
    console.log("Invalid Login")
}


// Task 10 – Session Finder
// Take hour value:
let hour = 14

if (hour >= 1 && hour <= 12) {
    console.log("Morning")
} 
else if (hour >= 13 && hour <= 15) {
    console.log("Afternoon")
} 
else if (hour >= 16 && hour <= 19) {
    console.log("Evening")
}
 else if (hour >= 20 && hour <= 24) {
    console.log("Night")
}

// Bonus Challenge

console.log(true + true)
// true is treated as 1, so 1 + 1 = 2

console.log("5" - 2)
// "5" is converted into number 5, so 5 - 2 = 3

console.log("5" + 2)
// "5" is a string, so 2 is converted into a string and joined → "52"

console.log(null + 1)
// null is treated as 0, so 0 + 1 = 1

console.log(undefined + 1)
// undefined cannot be converted into a valid number, so output is NaN

console.log(Boolean(" "))
// A string with space is not empty, so Boolean value is true

console.log(Number(true))
// true is converted into number 1