// functions in java script
/* function add(a,b){
    console.log(a+b);
}
add(3,8) */

// to find odd or even in function 
/* let a=11;
function oddEven(a){
    if(a%2==0){
        return "even";
    }
    else{
        return "odd";
    }
}
console.log(oddEven(a)) */

//assigning a function 
/* let oddoreven=oddEven;
console.log(oddoreven(56)); */

// nameless function in javascript
/* let a=11;
let oddoreven=(a)=>{ // here i declare function like  "=>"
    if(a%2==0){
        return "even";
    }
    else{
        return "odd";
    }
}
console.log(oddoreven(a)) */

//single line of function 
let a=11;
let oddoreven=(a) => a%2==0 ? "even" : "odd" // => this is function declaration, ? fi condition declaration, : this is else declaration 
console.log(oddoreven(a))

//call back concept in function
// we can pass the function as the parameter of another function parameter
function opeartion(op,a,b){
    return op(a,b); 

}
let add=(a,b) => a+b;
let sub=(a,b) => a-b;

opeartion(add,2,5)
console.log(opeartion(add,2,5))