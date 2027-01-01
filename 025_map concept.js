// map in java script
let map=new Map(); // it like object data type

// to insert the value in there
// use set function 
map.set(1,"saran")
map.set(2,"sachin")

// another method of insert the value in there
map.set(3,"sam")
    .set(4,"kanishik")
 console.log(map);
 console.log(typeof map)

//to access the particular value
console.log(map.get(1));

// to find the value 
console.log(map.has(2));
console.log(map.has(5));

//to delete the particular value in there
map.delete(4);
console.log(map);

// to delete entire
// map.clear();
// console.log(map);

// to know the size 
console.log(map.size);

//for loop in map to get keys in that map
for(key of map.keys()){
    console.log(key);
}

//for loop in map to get values in that map
for(value of map.values()){
    console.log(value);
}
