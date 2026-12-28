// arrays
let fruits=new Array();
// array is under comes in constructor and object behind that
console.log(typeof fruits)

// to assign values in that array like this 
fruits=['banana','apple'];
console.log(fruits)

// another methos of array creation 
let arr=[];
arr=['saran','sachin'];
console.log(typeof arr);
console.log( arr);

// another method of array creation 
let arr1=['saran','sachin','sam','kanishik'];
console.log(typeof arr1);
console.log(arr1);
// it allows different data types 

// to fetch the value from the array
console.log(arr1[0])

// to add the values in array 
/* arr1[4]="punya"
console.log(arr1) */

// it add the value in last of that array (push)
arr1.push("divya")
console.log(arr1)

// to add the value in firat of that array
arr1.unshift("suba")
console.log(arr1)

// to remove the value from last 
arr1.pop()
console.log(arr1)

// to remove the value form the array most first
arr1.shift()
console.log(arr1)

// for loop in array
for(arr3 of arr1){
    console.log(arr3)
}

//in operator in array
for(arr3 in arr1){
    console.log(arr1[arr3])
}

// to find the lenth of array
console.log(arr1.length)
