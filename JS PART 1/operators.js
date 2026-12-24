//!JAVASCRIPT OPERATORS

//! 1. ARITHMETIC OPERATORS

//! Ex: +  -  *  /  %  **

//* ADDITION (+)

console.log(10 + 20)//30

console.log(10 + "20")//1020

console.log("10" + 20)//1020

console.log(10 + true)//11

console.log(10 + false)//10

console.log(10 + null)//10

console.log(10 + undefined)//NaN

console.log(10 + 20 + "JS")//30JS

console.log("JS" + 10 + 20)//JS1020

console.log(typeof (10 + "20"))//string

//* SUBTRACTION (-)

console.log(20 - 10)//10

console.log(20 - "10")//10

console.log("50" - "20")//30

console.log(20 - true)//19

console.log(20 - false)//20

console.log(20 - null)//20

console.log(20 - undefined)//NaN

console.log(20 - "abc")//NaN

console.log(typeof (20 - "10"))//number

//* MULTIPLICATION (*)

console.log(5 * 5)//25

console.log(5 * "5")//25

console.log("5" * "2")//10

console.log(5 * true)//5

console.log(5 * false)//0

console.log(5 * null)//0

console.log(5 * undefined)//NaN

console.log(5 * "abc")//NaN

console.log(typeof (5 * "5"))//number

//* DIVISION (/)

console.log(10 / 2)//5

console.log(10 / "2")//5

console.log("20" / "2")//10

console.log(10 / true)//10

console.log(10 / false)//infinity

console.log(10 / null)//infinity

console.log(10 / undefined)//NaN

console.log(10 / "abc")//NaN

console.log(typeof (10 / "2"))//number

//* MODULUS (%)

console.log(10 % 2)//0

console.log(10 % 3)//1

console.log(10 % "3")//1

console.log(10 % true)//0

console.log(10 % false)//NaN

console.log(10 % null)//NaN

console.log(10 % undefined)//NaN

//* EXPONENT (**)

console.log(2 ** 2)//4

console.log(10 ** 2) //100

//! 2. INCREMENT & DECREMENT OPERATORS

//* PRE INCREMENT

let a = 10

console.log(++a)//11

console.log(a)//11

//* POST INCREMENT

let b = 20

console.log(b++)//20

console.log(b)//21

//* PRE DECREMENT

let c = 15

console.log(--c)//16

console.log(c)//16

//* POST DECREMENT

let d = 25

console.log(d--)//25

console.log(d)//24

//! 3. COMPARISON / RELATIONAL OPERATORS

//! Ex: > < >= <= == === != !==

let num1 = 10

let num2 = 20

let num3 = "10"

console.log(num1 > num2)//false

console.log(num1 < num2)//true

console.log(num1 >= num3)//true

console.log(num1 <= num3)//true

console.log(num1 == num3)//true

console.log(num1 === num3)//false

console.log(num1 != num3)//false

console.log(num1 !== num3)//true

console.log(false == 0)//true

console.log(false === 0)//false

console.log(null == undefined)//true

console.log(null === undefined)//false

console.log("" == 0)//true

console.log("" === 0) //false

//! 4. LOGICAL OPERATORS

//! Ex: && || !

let x = 10
let y = 20
let z = "10"

//* LOGICAL AND (&&)

console.log(x < y && y > x)//true

console.log(x === z && y > x)//false

console.log(true && true && true)//true

console.log(true && false)//false

console.log(10 && 20)//20

console.log(0 && 20)//0

console.log("" && "JS")//""

//* LOGICAL OR (||)

console.log(x > y || y > x)//true

console.log(x === z || y < x)//false

console.log(10 || 20)//10

console.log(0 || 20)//20

console.log("" || "JavaScript")//Javascript

//* LOGICAL NOT (!)

console.log(!true)//false

console.log(!false)//true

console.log(!(10 > 5))//false

console.log(!(10 < 5)) //true