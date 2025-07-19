// import Zoro, { Name, Navigator } from "./util.js" 

// console.log("hi")
// console.log(Name)
// // GreetFun()
// console.log( Navigator)
// console.log(Zoro)

let name = "Luffy"
name = "Zoro"
// let declared variable are block scoped and reassignable 

const role = "Captain"
// role = "Swordsman" // we will get Type error
// const declared variables are block scoped and can not be resignable, if we do we get Type Error

//let and const are replacement to var, which are introduced in ES6(version relesed in 2015)
// where var - fucntional scope and re-declarable and re-assignable in same scope
// let and const can re-declarable in same scope

// Identifers - are the name given to container which store the value, in above "name" and "role" are Identifier
/**
 * Rules of Naming Identifier
 * only alphabates(upper/lower) and number and in special character only $ and _ allowed
 * it can start with alphabates or special character($ / _) but not with number later we can use
 * they should clash with existing keyword / predefined word like, if, const, for, let....
 * better use camael casing for  - camelCase - userDetails
*/

// we can write different type of fucntion

// Named fucntion / function declaration / function statement / Named function expression
function greet1() {
    console.log("Hi, how r u")
}
// these are hoisted and assigned complete function itself- so we access these function before the decalration

// fucntion expression / Anonymous function expression / Assigned Fucntion / Inline Function
// fucntion expression when we assign the anonymous function as a value to variable
const greet2 = function () {
    console.log("Hi, how are you")
}
// these are hoisted as variable declared with const as they - 
// are hoisted and moved to temporal dead zone which we cannot access them before the declaration

// Named fucntion expression / Self-named function 
// Named fucntion expression when we assign a named fucntion as a variable
// we Used for recursion
const greet3 = function greeting() {
    console.log("Hi, How are you")
}

// Arrow function / Fat arrow fucntion / lambda function 
// shortest way write the function () => {}
const greet4 = () => {
    console.log("Hi, how are you")
}
// NO own - this, arguments, or new


// Immediatly invooked funtion 
//  - function which are invoked as soon as they declared
(function(){
    console.log("Hi, how are you");
})();
// function(){
//     console.log("Hi, how are you");
// } // thros an syntax error - Uncaught SyntaxError: Function statements require a function
// - we can not write the anonymous function directly in js, it gives syntax error if we try(Uncaught SyntaxError: Function statements require a function)
//  we use this in 


greet1()
greet2()
greet3()
greet4()


const user = { name: "Luffy", age: 32 }

console.log(user)
console.log(user.name)


const crew = ["Luffy", "Zoro", "Sanji"]

const member = crew.map(member => member + " 1")
console.log(member)
console.log(crew.length)


// else if loop
if(false){
console.log("hi i am if")
}else if(false){
console.log("hi i am 1st else if")
}else if(true){
console.log("hi i am 2nd else if")
}else{
console.log("hi i am default else")
}

// for of loop
for(const member of crew) {
    console.log(member)
}

const crewObj = {
    captain: "Luffy",
    swordsman: "Zoro",
    cook: "Sanji",
}
// destructuring of object
const {captain, swordsman, cook} = crewObj

console.log(captain, cook)

const {sony, wipro, infosys} = {
    sony: "Sony",
    wipro: "Wipro",
    infosys: "Infosys"
}
console.log(sony, wipro, infosys)

// Array destructuring
const [rogercCaptian, viceCaptain] = ["Roger", "Relyie", "Gabban"]
console.log(rogercCaptian, viceCaptain)

// skip value
const fruits = ["Mango", "Apple", "Banana"]
const [mango, ,banana] = fruits
console.log(mango, banana)

// rest
const [head, ...tail] = [1, 2, 3, 4]
console.log(head, tail)

// default value
const [a = 10, b = 5] = [30]
console.log(a, b)

// swapping variable
// let x = 1, y = 2;
// console.log(x, y)
//  [x, y] = [y, x];
// // console.log(x, y)


const sum = ([a, b]) => {
    console.log(a + b)
}

sum([10, 5])


