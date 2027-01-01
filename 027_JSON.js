// JSON = JavaScript Object Notation
// it like object

// to conver the object into JSON
let user={
    name:"saran",
    age:23,

}
console.log(JSON.stringify(user));

// to convert the string to JSON
let user1='{"name":"saran","age":"23","phone_nu":"7857953457"}'
console.log(JSON.parse(user1));