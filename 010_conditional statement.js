let isAdult=10;

if(isAdult>18){
    isAdult=true;
}
else{
    isAdult=false;
}
console.log(isAdult)

// nested if 
let age=10;
if(age>19){
    age="Adult"
}
else if(age<19 & age>10){
    age="Teenager";
}
else{
    age="child"
}
console.log(age)

//operators in conditional statement 
// to write the conditional statement simple form 
let person;
let age1=10;
person=(age1>19)? "adult" : "teenager" // here (age1>19) is condition '?' is form of if ':' is form else
console.log(person)

// nested operators in conditional statement
let person1;
let age2=10;
person=(age2>19)? "adult" : (age2<19 & age2>10)? "teenager" : "child" // here (age1>19) is condition '?' is form of if ':' is form else
console.log(person)