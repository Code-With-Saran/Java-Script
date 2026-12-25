// first data type number
let num1=10;
let num2=31.44;
let num3=29;
console.log(num1,num2,num3);
console.log(typeof num1);
console.log(typeof num2);
console.log(typeof num3);

//special numeric values
let infi=Infinity
let miniinfi=-Infinity
console.log(infi)
console.log(miniinfi)
console.log(typeof infi)

//second data type BigInt
//if u want to operate the number above 2^53-1 because the memerory allocation is lesser than that defaulty so we use BigInt
let num4=2 ** 53-1
console.log(num4)
//9007199254740991

console.log(num4+1)
console.log(num4+2)
console.log(num4+3) //wrong

// so we use BigInt
//declaration n
let bigint=9007199254740991n
console.log(bigint+1n)
console.log(bigint+2n)
console.log(bigint+3n)

// Third data type string
let stringa="hi"
let stringb="hi this is'saran' "
let stringc=`hi''this is saran from "hello"`
console.log(stringa,stringb,stringc)
//embeding using back tick
let add=`1+2 = ${1+2}`
console.log(add)

//boolean data type
let bool=true
console.log(typeof bool)
let condition=1<8
console.log(condition)

//null data type
let age =null;
console.log(age);

// undefind
let height;
console.log(height)

// java script is dynamic 
