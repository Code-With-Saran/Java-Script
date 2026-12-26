// OR, AND ,NOT, CO
// eligibility for marriage 
let age=18;
let gender="female";
// AND 
age=(age>=18 && gender=="female")? "u are eligibile" : "y are not eligibile"
console.log(age)

// OR 
let age1=18;
let gender1="female";
age1=(age>=21 || (age1>=18 && gender1=="female"))? "u are eligible" : "u are not"
console.log(age1)

// NULL 
let age2;
let current_age=age2 ?? 19;
console.log(current_age)
 
