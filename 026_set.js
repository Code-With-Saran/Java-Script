// set is also like map
// it stores unique value
let set=new Set();

console.log(set);
console.log(typeof set);

// to insert the value
set.add("saran")
set.add("sachin")
console.log(set);

// another method to insert
set.add("sam")
    .add("punya")
    console.log(set);
// set does not allow the duplicate value

//to detele
set.delete("saran")
console.log(set);

// to find the value is present or not 
set.has("sachin")
console.log(set.has("sachin"));

// to find the size 
console.log(set.size);

// to delete entire 
//set.clear()

// for loop in set
for(s of set){
    console.log(s);
}