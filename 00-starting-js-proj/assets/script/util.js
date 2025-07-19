export const Name = "Luffy"
// export default function() {
//     console.log("Hi, How are you?")
// }

// export default "Zoro"
export const Navigator = "Nami" 
const cook = "Sanji"
export default cook

// export const "Sanji" // this gives error

/**
 * 
 * we should use only one default import in file
 * we can use any number of named import in file
 * we can combine both named and default export, where default will be only one and namaed will as many as we want
 * 
 */
/**
 * Difference
 * 
 * Named export and import
 * 
 * 
 * we can Have any number of import in a single file
 * It is mandatory to give the name for variable or function on named export 
 * export const "Sanji" or export fucntion(){} // this gives Syntax error
 * we should we use the same name while importing 
 * we import the same name inside curly braces - import { Name } from "./utils.js"
 * 
 * 
 * Default Export and import
 * 
 * We should have only one defualt ecport for file
 * Name for variable and fucntion is not mandatory, we can export either way
 * export default "Sanji" or export default const name = "Sanji" // no error
 * export default expects either: An expression or declaration immediately after it,
 * so export deafult const name = "Sanji" // gives error we can't have const after the default
 * 
 * export const name = "Sanji"  // gives error
 * export const "Sanji" or const name = "Sanji"; export default name // all these are valid
 * we can import with any name we want all work- even without name export or in named export, use it without curly braces
 * ex: import Zoro from "./utils" work fine for un-named export also work fine for named even i use th "cook" as identifier while epxort
 * 
 * 
 */