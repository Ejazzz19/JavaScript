// for in loop
let user = {
    name: "pavan",
    age:25,
    married: true
}
 for (let keys in user){
    console.log(keys)
    console.log(user[keys])
 }
//  for of loop
let str ="Hai"
let arr=["Html","Css","Js"]

for (let character of str) {
    console.log(character)
}

for (let element of arr){
    console.log(element)
}