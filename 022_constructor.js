/* let a={
    name:"saran",
}
// the below line shows how to create the constructor
function user(a){
    this.name=a;
} // here i create the new function this method is called constructor

let saran=new user("saran") // here i create the new function this method is called constructor
// if want to create multiple object like this 
let sachin= new user("sachin")
console.log(saran, sachin ) */






// here we can assign the functionj in that constructor object
let a={
    name:"saran",
}
// the below line shows how to create the constructor in that inside we can create the function also
function user(a){
    this.name=a;
    this.age=function () {
       return 23; 
    }
} 
let saran=new user();
console.log(saran.age());