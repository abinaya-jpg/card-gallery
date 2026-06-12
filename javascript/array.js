// it is used to store multiple values in a single variable.

// All the individual elements stored in an single variable is Array. 

// Homogeneous datatype:
// let stuname=['vicky','sushma','abinaya']
// which all the elements are belongs to same datatype
//waht are the opertaion in array 
//push => add the elements in the array .
// Pop => remove elemets fronm the array at the end.
// unshift => add the element at the first 
// shift => removes the elements at first 
// includes => check the value inside the array   
// index of => checks the injdex of the array 
// concat => to add the two array
// join => The join() method converts an array into a string by joining all elements.

// slice => The slice() method extracts a portion of an array without changing the original array.
//array.slice(start, end)
//start → starting index
//end → ending index (not included)

// splice => The splice() method adds, removes, or replaces elements in an array. It changes the original array.
//(splice(startIndex, deleteCount))
//array = [1,2,3,45]
//array.splice(2,1)
//2 → Start at index 2
//1 → Remove 1 element from that position

// let arr=[8,25,14,2,7];
// let largest = arr[0];
// for(let i=1;i<arr.length;i++){
//     if(arr[i]>largest){
//         largest=arr[i];
//     }
// }
// console.log(largest);

// let arr1=[1,2,3,4];
// let lar = Math.max(...arr1);
// console.log(lar);


// let name ="Abinaya";
// let count = 0;
// for(let i=0;i<name.length;i++){
//     let ch = name[i].toLowerCase();

//     if(ch==='a'|| ch==='e' ||ch==='i'||ch==='o'||ch==='u'){
//         count++;
//     }
// }
// console.log(count);

// function countVowels(str){
//     let count=0;
//     for(let char of str.toLowerCase()){
//         if('aeiou'.includes(char)){
//             count++
//         }
//     }
//     return count;
// }
// console.log(countVowels('Javascript'));





// for(let i = 1;i<=10;i++){
//     if(i%2!=0){
//         continue;
//     }
//     console.log(i);
    
// }

// let sent='I am a good singer'
// let counts=sent.trim().split(" ");
// console.log(counts.length);


let word = "madam";
let reverse = word.split("").reverse().join("");
if(word===reverse){
    console.log('this is palindrome');
    
}
else{
    console.log('this not a palindrome');
    
}
