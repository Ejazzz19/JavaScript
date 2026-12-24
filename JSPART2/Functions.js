// // 1) Function Declaration
// // It is the most common or traditional way of creating function

// // i) Normal Function
// // It is a function declared or created using function
// // keyword and specifying function name.
// // They don't accept any parameters or return any value.

// function Normal(){
//     console.log("Wake Up...")
// }
// Normal()

// // Parameterized Function
// // It is a type of function which accepts inputs from the
// // user through parameters.

// // Arguments - are the values sent to the function.
// // Parameters - are the variables which stores arguments.

// function Parameter(a,b){
//     console.log(a*b)
// }
// Parameter(2,3)
// Parameter(2)
// Parameter()
// Parameter(2,3,4)

// // Return Function

// // It is a type of function which sends a value back.
// // Code after return keyword will not be executed.

// function Friend(){
//     return "I am Back"
// }
// console.log(Friend())

// // example 2
// function food(item){
//     return "my fav is"+item 
// }
// console.log(food("mandi"))

// // ex 3
// function Friend(){
//     return "I am Back"
// }
// result=Friend()
// console.log(result)

// // 2)Function Expressoin

// // if the functoins are stored in a variable ,they are referred as function expression
// // functions are treated as values
// // Example
// let example =function demo() {
//     console.log("bye")

// }

// // Anonymous functions
// // they are the types of function which donot have function name
// // store them in a variable,commonly used as callback functions

// // Example 1
// let something= function (){
//     console.log("How are you?")
// }
// something()

// // Example 2
// const prod= function(a,b) {
//     console.log(a*b)

// }
// prod(3,5)
// prod(10,2)

// // Example 3
// const wish =function (user) {
//     return "WELCOME "+user;
// }
// console.log(wish("pavan"));
// let output=wish("Monty");
// console.log(output)

// // 1.1) Arrow Function
// // ES6 (2015).
// // Shorter syntax to create a function.
// // doesn't have function keyword as well as function name.
// // modern js and react applications.
// // lambda expressions.


// //* Example 1: (Normal Arrow Function)

// let breakfast = () => {
//     console.log("Had Breakfast?")
// }

// breakfast()


// //* Example 2: (Parameterized Arrow Function)

// let div = (a,b) => {
//     console.log(a/b)
// }

// div(9,3)
// div(9,4)


// //* Types (Based on return keyword)

// //! a) Explicit Return Arrow Function
// // If you need to return a value and if you use return
// // keyword then it is a explicit return arrow function.

// let explicit = (a, b) => {
//     return a+b
// }

// console.log(explicit(2, 3))


// //! b) Implicit Return Arrow Function
// // If you need to return a value and we dont use return keyword then it is a
// // implicit return arrow function.
// // Single line expressions
// // remove return keyword as well as curly braces

// let implicit = (a,b) => a+b

// console.log(implicit(2, 3))


// //! Behavior

// //* a) Single Parameter (No need to specify parenthesis for parameters)

// const askSomething = msg => msg

// console.log(askSomething("How is your life going on?"))


// //* b) No Parameters (If there are no parameters then we can replace parenthesis
// // with underscore)

// const hadChai = _ => true

// console.log(hadChai())

// ii) Function returns another function

// Example 1:
function outer() {
    console.log("Outer Function Executed");
    return function inner() {
        console.log("Inner Function Executed");
    }
}

// 1st Way of executing
let result = outer();
result();

// 2nd Way of executing
outer()();

// Example 2:
const qspiders = () => {
    let trainer = "Monty";
    return () => {
        let subject = "Python";
        return () => {
            let durationInDays = 90;
            return () => {
                console.log("Hi There ! Myself " + trainer + ", I teach " + subject + " in " + durationInDays + " days");
            }
        }
    }
}

// 1st Way of executing
let step1 = qspiders();
let step2 = step1();
let step3 = step2();
step3();

// 2nd Way of executing (Currying)
qspiders()()()();


// Example 3:
function lunch() {
    const restaurant = "Krishnapattnam";
    return function () {
        return () => {
            console.log(restaurant);
        }
    }
}

// 1st Way of executing
let l1 = lunch();
let l2 = l1();
l2();

// 2nd Way of executing (Currying)o
lunch()()();

//!Function Currying

// It is the process of transforming a function taking multiple arguments into
// nested series of function each taking single argument.

//*Function taking multiple arguments

function add1(a, b, c) {
    return a + b + c;
}

console.log(add1(10, 20, 30));

//*Nested series of function each taking single argument

let add2 = a => b => c => a + b + c;

console.log(add2(10)(20)(30));