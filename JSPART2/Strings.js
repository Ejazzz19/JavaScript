
// Strings:
// are sequence of characters used to represent textual data in javascript.
// are enclosed in Single Quotes(''), Double Quotes("") or Backticks(``).
// are immutable (after creation cannot be changed).

// Ways of creating a string

/*1)Using Single Quotes ('')*/
let trainer = 'Pavan';
console.log(trainer);
console.log(typeof trainer);

//*2)Using Double Quotes ("")
let subject = "Core Java";
console.log(subject);
console.log(typeof subject);

//*3)Using Backticks (``)
// ES6
// Template Literals
// Supports interpolation using ${} and multi-line strings
// Interpolation means writing expression inside strings

let duration = `90`;
console.log(duration);
console.log(typeof duration);

console.log(`My name is ${trainer} I teach ${subject} in ${duration - 5} days`);

console.log(`
H
I
`);

// Accessing the characters of a string.
// To access the characters of a string we use indexing concept
// Index value always starts from 0.
// If the index value is equal to length or greater than length it returns undefined.
// Negative indexing is not supported.

let breakfast = 'Dosa';
console.log(breakfast[0]) //D
console.log(breakfast[2]) //s
console.log(breakfast[4]) //undefined
console.log(breakfast[-1]) //undefined

//Length
// is a property which returns the total number of characters in a string.

let dosaType = "Masala Dosa"
console.log(dosaType.length) //11
console.log(dosaType[dosaType.length - 1]) //a
console.log(dosaType[dosaType.length - 2]) //s

//Strings are immutable?
//Once created cannot be changed.

let data = "Hi";
console.log(data);
data[1] = "a";
console.log(data);

//Methods:

//1)toLowerCase()
// converts to lowercase
let market = 'PVT';
console.log(market.toLowerCase())

//2)toUpperCase()
// converts to uppercase
let restaurant = "Krishnapattnam";
console.log(restaurant.toUpperCase())

//3)at(index)
// returns the character at the specified index.
// If the index value is equal to length or greater than length it returns undefined.
// Negative indexing is supported.

let classStatus = "Sleeping";
console.log(classStatus.at(0)) //S
console.log(classStatus.at(5)) //i
console.log(classStatus.at(8)) //undefined
console.log(classStatus.at(-2)) //n

//4)trim()
// removes the spaces at the beginning and end of a string.

let fullName = "   Model Monty   ";
console.log(fullName.trim())
