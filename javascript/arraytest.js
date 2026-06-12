let num1 = [10, 20, 30, 40];

num1.push(50);

console.log(num1);



let arr = [20, 30, 40];

arr.unshift(10);

console.log(arr);




let fruits = ["apple", "banana", "orange"];

console.log(fruits.length);



let n = [10, 20, 30, 40, 50];

let middlePosition = Math.floor(n.length / 2);

console.log(middlePosition);
console.log(n[middlePosition]);



let data = [10, "Hello", true, null];

console.log(data);



let student = [
    {name: "Abi",
     age: 21}
     
   
];

console.log(student[0].name);
console.log(student[0].age);




let str = "mom";

let reversed = str.split("").reverse().join("");

if(str === reversed){
    console.log("Palindrome");
}
else{
    console.log("Not Palindrome");
}



let a = 10;
let b = 20;

a = a + b;
b = a - b;
a = a - b;

console.log("a =", a);
console.log("b =", b);


// Array:
// can be store different data types.
// Acessing using index.

// Object:
// Stored as key pairs.
// Acessing using that keys 