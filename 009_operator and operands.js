// 7+8
// +,-,*,/ operators
// 7,8 are operands

//unary operators
let a=1
a=-a // unary operator
console.log(a)

let b=-1
b=-b
console.log(b)

// binary operator +,-,/,*,**,%,<,>,!=, ==, ===
let c=4,d=5
let sum=c+d
console.log(sum)

//string concadination 
/* let x='hi'
let y=' hello'
console.log(x+y) */


/* let x='2'
let y='9'
let add=Number(x)+Number(y)
console.log(add) */

// to covert the above scenario using unary operator
let x='2'
let y='9'
let add=+x + +y
console.log(add)

// assign operators
let f=g=h=j=9
console.log(f,g,h,j)

// modify in place 
let l=5
l+=10
console.log(l)

// increment and decrement 
let u=10
u++ // increment 
console.log(u)

let n=20
n--
console.log(n)