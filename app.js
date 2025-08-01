// data types : String, Number, Boolean, null, undefined, object
// console.log(typeof(null))
// if we assign an object to a variable, that variable does not actually hold the object, rather it holds a "reference" that points to the object in memory 

// Multiple variables can be defined in a single statement 
// let name = 'payam',
//     age = 35,
//     town;
// town = 'LA';

// let number = 123.345;
// number = number.toString()
// console.log(typeof(number))
// console.log(number.toString())
// console.log(number.toFixed(0));
// console.log(parseInt(number))

// if (true) {
//   console.log('truthy!');
// } else {
//   console.log('falsey!');
// }
// falseys : null, undefined, NaN, 0, false, '' 
// || operator returns first true 
// && operator returns last true if all are true or returns first false 

// loops : 
// while loop:
// let number = 1;
// while ( number < 10) {
//     console.log('number is : ',number)
//     number++
// }
// let color = 'yellow';

// if(color === 'green') {
//     console.log('GO')
// }else if(color === 'yellow') {
//     console.log('SLOW')
// }else if(color === 'red') {
//     console.log('STOP')
// }else {
//     console.log('WHATEVER')
// }

// let word = '';
// let words = [];
// while(word !== 'end'){
//     word = prompt('ENTER');
//     if(word !== 'end') words.push(word);
//     alert(`you've enterd ${words.join(',')}`)
// }

// let colors = ['red', 'green', 'blue'];

// for(let i = 0; i < colors.length; i++) {
//     console.log(colors[i])
// }
// exersize : 
// let choice = prompt('enter a,b or c');

// if (choice === 'a'){
//     console.log('apple')
// } else if (choice === 'b') {
//     console.log('bananna')
// } else if (choice === 'c') {
//     console.log('CCCCCCCCC')
// }else {
//     console.log('bye')
// }


// let userPrompt = '';

// while(userPrompt !== 'fruit') {
//     userPrompt = prompt('ENTER');
//     console.log(userPrompt)
// }

// let userPrompt = prompt('ENERT').toString();
// let score = [a,b,c,d,f]
// if(userPrompt){
//     for(let i = 0; i < score.length; i++){
//         if(userPrompt === score[i]){
//             console.log('PASS')
//         } else {
//             console.log('fail')
//         }
//     }
// } else {
//     console.log('WRONG')
// }

let movies = ['Caddyshack', 'Interstellar', 'Scarface'];
// console.log(movies[0])
// console.log(movies[1])
movies.push('payam');
// console.log(movies)
movies.pop();
// console.log(movies)

// remove from the front 
movies.shift()
// console.log(movies)
movies.unshift('Caddyshak');
// console.log(movies)


// array.splice(start, deleteCount, newItem1, newItem2...)
movies.splice(1,0,'payam');
// console.log(movies)


// movies.forEach(e => {
//     console.log(e)
// })

// for(let i = 0; i < movies.length; i++) {
//     console.log(movies[i])
// }
let newMovies = movies.slice(1,movies.length)
// console.log(newMovies)

// FOR copy of array 
let copyOfMovies = [...movies];
// console.log(copyOfMovies)

let singleString = movies.join(', ');
// console.log(singleString)

// console.log(movies.indexOf('Interstellar'))

// if(movies.includes('payam')){
//     console.log('yes')
// }else {
//     console.log('FALSE')
// }
// console.log(movies.reverse())

// let arr = [2,5,1,8];
// console.log(arr.sort())


// ARRAY LAB :
const foods = [];
console.log(foods)
foods.push('Cheeseburger');
foods.unshift('Pizza');
console.log(foods);
foods.unshift('Taco');
console.log(foods);

let favFood = foods[1]
foods.splice(2,0,'Tofu');
console.log(foods);
foods.splice(1,1,'Sushi', 'Cupcake');
console.log(foods)

let yammi = foods.slice(1,3)
let soyIdx = foods.indexOf('Tofu');
let allFoods = foods.join('-> ');
let hasSoup = foods.includes('Soup');

const nums = [100, 5, 23, 15, 21, 72, 9, 45, 66, 7, 81, 90];
// nums.forEach(e => {
//     if(e % 2 !== 0) {
//         console.log(e)
//     }
// })
// nums.forEach(e => {
//     if(e % 3 === 0 && e % 5 !== 0) {
//         console.log('fizz')
//     } else if (e % 5 === 0 && e % 3 !== 0) {
//         console.log('buzz')
//     } else if (e % 3 === 0 && e % 5 === 0){
//         console.log('fizzbuzz')
//     }
// })
const numArrays = [
    [100, 5, 23],
    [15, 21, 72, 9],
    [45, 66],
    [7, 81, 90]
];

let numList = numArrays[numArrays.length - 1]
let num = numArrays[2][1]

let sum = 0;

numArrays.forEach(e => {
    e.forEach(el => {
        sum = sum + el
    })
})
// ++++++++++++++++++
// DAY 3
// ++++++++++++++++++
