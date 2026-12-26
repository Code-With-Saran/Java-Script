/* let year=2009;
year=(year%4==0 & year%100==0 & year%400==0)? "leap year" : "not a leap year"
console.log(year) */

//extist form
let year1=2000;
if(year1%4==0){
    if(year1%100==0){
        if(year1%400==0){
            console.log("leap year")
        }
        else{"not a leap year"}
    }
    else{"leap year"}
}
else{"not a leap year"}

//nested if condition in simple form 
// i wrote the above line in simple form of code management 
let year=2009;
year=(year%4==0)? (year%100==0)? (year%400==0)? "leap year" : "not a leap year" : "leap year": "not a leap year"
console.log(year)