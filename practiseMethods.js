// JavaScript Methods & Common Function (Checklist)
// Math.min()
let array = [1, 2, 3, 4];
let min = Math.min(...array);
console.log(min);
let max = Math.max(...array);
console.log(max);
let squareRoot = Math.sqrt(max);
console.log(squareRoot);
console.log(Math.pow(3, 2));
let substraction = min - max;
console.log(Math.abs(substraction));
let nForLowerst = 4.9;
let nForHighest = 4.1;
let nForNearest = 4.5;
console.log(Math.floor(nForLowerst));//floor represents lower side
console.log(Math.ceil(nForHighest));//5 ceil represents the roof(highest side)
console.log(Math.round(nForNearest));//5 round represents the round off side
console.log(Math.trunc(nForHighest));//4 it removes the decimal values
// Math.floor but the range should be 5 lowest and 9 highest:-
// Math.random()* 5<-multiplying unit 5 here means the count of the possible outcome which is here (5,6,7,8,9) also noted we calculate it by substracting max-min then that result will never include max value like here 9 is not included if we substract 9-5 = 4 (5,6,7,8)not 9 there fore we add +1 at the end of it to make sure that max value is included in it, and then at the end by adding the +5 at the end makes the value of lowest range value convert into that unit 5---------------------- 0<= x<1,but after applying (5(possible outcome count))+5(the lowest starting number) means 5<=x<10 at the end the formula is Math.random()*(max-min+1)+min
console.log(Math.floor(Math.random() * (9 - 5 + 1)) + 5);
console.log(Number.isNaN(parseInt(4)));
console.log(Number.isFinite(555));
console.log(Number("141"));
console.log(parseInt("45helo"));
console.log(parseFloat(5.5 + 5.4));
let stringx = " HELLOBROTHER ";
console.log(stringx.length);
console.log(stringx.toUpperCase());//HELLOBROTHER
console.log(stringx.toLowerCase());//hellobrother
console.log(stringx.includes("L"));//true
console.log(stringx.indexOf("L"));//2
console.log(stringx.slice(5, 12))//BROTHER
console.log(stringx.trim());
console.log(stringx.replace("HELLO","HEY"));

