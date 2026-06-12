let str = "Aptitute".toLowerCase();

let vowels = 0;
let consonants = 0;

for(let i = 0; i < str.length; i++){

    if(str[i] >= 'a' && str[i] <= 'z'){

        if("aeiou".includes(str[i])){
            vowels++;
        }
        else{
            consonants++;
        }
    }
}

console.log("Vowels =", vowels);
console.log("Consonants =", consonants);



let num = 153;

let temp = num;
let sum = 0;

while(temp > 0){

    let digit = temp % 10;

    sum = sum + (digit ** 3);

    temp = Math.floor(temp / 10);
}

if(sum === num){
    console.log(" is Armstrong Number");
}
else{
    console.log(" is Not Armstrong Number");
}



let num1 = 7;
let prime = true;

if(num1 <= 1){
    prime = false;
}
else{

    for(let i = 2; i < num1; i++){

        if(num1 % i === 0){
            prime = false;
            break;
        }
    }
}

if(prime){
    console.log(" is Prime Number");
}
else{
    console.log(" is Not Prime Number");
}




let marks = [85, 90, 78, 88];

let total = 0;

for(let i = 0; i < marks.length; i++){

    total = total + marks[i];
}

console.log(total);





let items = ["Rice", "Milk", "Sugar", "Oil"];
items.splice(1,1);
console.log(items);



let student = ["Abi", "priya","geetha"];
student.push("David");
student.push("Meena");
console.log(student);