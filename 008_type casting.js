// implicity type changing
// defaulty chaning the type
/* let age =23
console.log(age)
console.log(typeof age)

console.log('2'-'10')
console.log('2'*'10')
console.log('2'/'10')
console.log('2'+'10') */

// explicity type changing
let age =23
console.log(age)
console.log(typeof age)
age=String(age)
console.log(typeof age)

// in javascript we can change the string to number but in not a number NaN
/* let age1='saran'
age1=Number(age1)
console.log(age1) */

let age1=false
age1=Number(age1)
console.log(age1)

// boolean data type converstion 
/* let num1=1
num1=Boolean(num1)
console.log(typeof num1)
console.log(num1) */

// srting to boolean converstion 
let num1=''
num1=Boolean(num1)
console.log(typeof num1)
console.log(num1)

let num2=' '
num2=Boolean(num1)
console.log(typeof num2)
console.log(num2)

let num3='0'
num3=Boolean(num3)
console.log(typeof num3)
console.log(num3)
