// object in java script
// declaration of object in java script

let a={};
console.log(typeof a)

/* let car={
    name:"BMW",
    price:20000000,
    engine:"petrol,ev,diesel",
};
console.log(car)
console.log(car.name) */

// to delete the object value
/* delete car.price
console.log(car) */

// to add 
/* car['model']=2026
console.log(car) */

// to change the value 
/* car['model']=2027
console.log(car) */

// to set the function inside the object
let car={
    name:"BMW",
    price:20000000,
    engine:"petrol,ev,diesel",
    /* onroadprice(){
        return this.price+1000000; // here this is act like 'self' like in python function concept
    } */
};
/* console.log(car)
console.log(car.name)
console.log(car.onroadprice()) */

//operator in object
// first operator "in"
//console.log("price" in car)

for (key in car){
    console.log(key)
}

for (key in car){
    console.log(key+"-"+car[key]);
}

//refference in object
// first in variable
let x=10;
let y=x;
console.log(x,y);
y=20;
console.log(x,y) 
// in varible the reference is not applied here , but in object it can do that
//reference in object
let m={
    name:"saran",
    age:23,
};
let n=m;
console.log(m,n)
m.age=43;
console.log(m,n) 
// now it take reference from the object which we create first

// const in object 
const j={
    name:"saran",
    age:23
}
/* let k={}; // here we cant change the object but we can  change the values in it 
j=k; */

j.age=43;

// garbage selection 