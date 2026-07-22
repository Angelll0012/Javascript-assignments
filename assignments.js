//Student Introduction
const StudentName = "Angel"
let age = 20
let course = "SoftwareEngineer"

console.log ("StudentName:" +StudentName)
console.log ("age:" + age)
console.log ("course:" + course)


//Grade Checker(if..Else)
let grade = 75
if (grade >=80 && grade <=100 ){
    console.log("Excellent")
}else if (grade >=70){
    console.log("Very Good")
}else if (grade >=60 ){
    console.log("Good")
}else if (grade >=50 ){
    console.log("Pass")
}else if (grade <50 ) {
    console.log("Fail")
}



//Count from 1 to 10
for (let num = 1; num <=10; num++){
    console.log(num);
}

//Even Number(For loop + if)
for (let num = 1; num <=20; num++){
    if (num % 2 === 0){
        console.log(num);
    }
}

//Countdown(while loop)  
let num = 5;
while (num>=1){
    console.log(num);
    num--;
}

//Number checker(if else)
let number = -5

if (number > 0){
    console.log("Positive")
}else if (number < 0){
    console.log("Negative")
}else if (number == 0){
    console.log("zero")
}

//Bonus Challenge
for (let num = 1; num <= 10; num++){
    console.log("7 * " + num + "=" + (7 * num));
}












