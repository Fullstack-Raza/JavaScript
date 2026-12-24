const prompt = require("prompt-sync")();
// let userNum = prompt("Number:- ");
// for (let i = 1; i <= userNum; i++) {
//   if (i % 2 === 0) {
//     console.log(`${i} is even`);
//   } else {
//     console.log(`${i} is odd`);
//   }
// }

// let sum = 0 ;
// for (let i = 1 ; i<101;i++){
//   if(i%3===0 && i%5===0){
//     console.log(i);

//     sum++
//   }
// }
// console.log(sum);
// for(let i = 1 ; i<101;i++){
//   if(i%7===0){
//     break;
//   }
//   console.log(i);

// }

// for (let i = 1 ; i<21 ; i++){
//   if(i%3===0){
//     continue;
//   }
//   console.log(i);

// }
// let counter = 0
// for (let i = 1 ; i<101;i++){
//  if(counter===5){
//   continue;
// }
//   if(i%2===1){
//     console.log(i);
//     counter++
//   }
//   if(counter===5){
//     break
//   }
// }

// let number = 123456789;
// let din = 0;
// for (let i = 1; i < number; i++) {
//   number = Math.floor(number / 10);
//   din++;
//   console.log(number, din ,i);
// }

// let numer = 123456789
// let dn = 0
// while(numer>0){
//   numer = Math.floor(numer/10)
//   dn++
// }
// console.log(numer,dn);

// function dance(val1="raza"){
//   console.log(`${val1} naach raha hy `);
// }

// dance("ghoda")
// dance("gadha")
// dance("ghoda")
// dance()

// let add = function(v1,v2){
//   console.log(v1+v2);

// }

// add(23,34)

// function rtn (val1){
//   return 12 + val1
// }

// let c = rtn(13);
// console.log(c);

// function parent (c){

//   return function(){
// console.log(c);

//   }
// }

// parent(20)()

// function abcd() {
//   let a = 20;
//   function efg() {
//     let b = 30;

//     function gij() {
//       let c = 40;
//     }
//   }
// }

// (function(q){
//   console.log(q);

// })(786)

// let multiply = (a,b)=>{
//   return a*b
// }

// function sum (...val){
// let sum = 0
// val.forEach(function(a){
//   sum+=a
// })
// return sum;

// }

// console.log(sum(1,2,3));

// function checkAge(age) {
//   if (age < 18) return "kid";
//   return "adult";
// }

// console.log(checkAge(162));

// function abc (val){
// val()
// }

// abc(function(){
//   console.log("huihuihui");

// })

// function outer(){
//   let count=0
//   return function(){
//     count++
//     console.log(count);

//   }
// }

// const counter = outer()
// counter()
// counter()

// function bmi(w,h){

//   return w / (h*h)
// }

// console.log(bmi(66,1.7).toFixed(2));
// console.log(bmi(69,1.7).toFixed(2));
///////////////////////////////////////////////////Array

let a = [1, 2, 3, 4, 5, 6, 7, 8, 9];
// a.push(0)
// a.pop()
// a.shift()
// a.unshift(0)
// a.splice(3,3)    // ea bich sy value ahttata hy
// let b = a.slice(0, 3); // ya return krta hy array ki copy or us me changing krta hy
// console.log(a);
// console.log(b);
// a.reverse()
// console.log(a);
// let sr = a.sort(function(ac,b){return b-ac})
// console.log(sr);

a.forEach(function (val) {
  if (val % 2 === 0) {
    console.log(val + 5);
  }
});

let ma = a.map(function (val) {
  if (val > 4) {
    return val;
  }
});
console.log(ma);

let fil = a.filter(function(val){
    if(val>6){return true}
})
console.log(fil);

let red = a.reduce(function(a,b){
return a+b
},0)
console.log(red);

let p1 = [5,12,8,20,3]
let np1 = p1.filter(function(val){
    if(val>10){return true}
})

console.log(np1);

let p2 =[10,20,30]
let np2 = p2.reduce(function(a,b){return a+b},0)
console.log(np2);



let obj={
name:"raza",
age : 25,
khana : "kabab"
}
let {"name":neem}=obj
console.log(neem);


// for (let key in obj){
//   console.log(key,obj[key]);

// }

let obj2 = JSON.parse(JSON.stringify(obj))
// console.log(obj2);
