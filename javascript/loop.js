// for(let i = 10; i>=1;i--){
//     console.log(i);
    
// }


// let page = 0;
// let totalpage =5;
// while(page<totalpage){
//     page++;
//     console.log(page)

// }

// // 1.print 1 to 10ns 
// let i =0;
// while(i<=10){
//     console.log(i);
//     i++;
    
// }
// //2.print 100 to 0

// let j = 100;
// while(j>=0){
//     console.log(j);
//     j--
    
// }

// //3.while even-no

// let num =1;
// while(num<=20){
//     if(num%2==0)
//         console.log(num);
//     num++
        
// }


// //4.sum of nos
// let n=1;
// let sum = 0;
// while(n<=10){
//     sum +=i;
//     i++
// }
// console.log(sum);


// //5.break 
// for(let i =0;i<=5;i++){
//     if(i===3)break;
//     console.log(i);
//     i++;
// }


// //6.break & continue
// for(let i =0;i<=5;i++){
//     if(i===3)continue;
//     if(i===4)break;
//     console.log(i);
//     i++;

// }

// //7.nested for loop
// let n=5;
// for(let  i =1;i<=n;i++){
//     let pattern = "-";

//     for (let j = 1; j<=i; j++){
//         pattern += "*";

// }
// console.log(pattern);

// }



//8.pyramid
// for(let i =5;i>=1;i--){
//     let pattern ="-";

//     for(let j=1;j<=i;j++){
//         pattern += j;
//     }
//     console.log(pattern);
// }

//swith statement 
// syntax:

// switch(value){
//     case condition :
//         //code
//         break;
    
//     case condition:
//         //code
//         break; 
//     default:
//         //code       
// }

// let day = 4;
// switch(day){
//     case 1:
//     console.log('Monday');
//     break;


//     case 2:
//     console.log('Tuesday');
//     break;

//     default:
//         console.log('invalid statement');
        
    
// }

//Do while loop 

let secretno=8;
let guess;
do{
    guess = passInt(prompt("enter the value of guess"));

    if(guess<secretno){
        console.log('lesser');
        
    }

    else if(guess>secretno){
        console.log('greater');
        
    }
    else{
        console.log(guessed);
        
    }
}
while(guess!=secretno)








