const a =[10,15,20,25,30];
console.log(a);
console.log(a[0]);
console.log(a.length);
console.log(a(a.length-1));

for(let i=1;i<=a.length;i++){
    console.log(a[i]);
    
}

//sum of array 
const b = [1,2,3,4];
const sum = 0;
for(let i =0;i<=b.length;i++){
    sum+=b[i];
    console.log(sum);
    
}


//spread operator
let a =[1,2];
let b =[3,4];

let c =[...a,...b];
console.log(c);

//Array destructuring 

let arr = [10,20,30]

let [a,b,c]=arr;
console.log(a);//a=arr[0]=10
console.log(b);//b=arr[1]=20
console.log(c);//c=arr[2]=30

//normal access 
const obj={
    name:'Abinaya',
    age:21,
    city:'rmd'
}
let name = obj.name;
let age = obj.age;

//object destructuring 

let student={
    name1:'Abinaya',
    age1:21
}
let{name1,age1}=student;




