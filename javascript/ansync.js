// ASYNCRONOUS in javascrpt behaving like unblocking
// only wity he help of browser it worlks 
//which is first in first out 

// call stack              browser              call queue

// last in first out     Event loop                         first in first out    

// sync in js is blocking 
// the function ootside said to be qan synchorous(global scope)


// console.log('step 1');
// console.log('step 2');
// console.log('step 3');


// browser will take the time correctly 
// async will be handled with this the help of 

// 1.setTimeout 
// 2.setInterval

setTimeout(()=>console.log('print anything'),4000);
setTimeout(()=>console.log('call me'),2000);

  //global scope 

  console.log('a1');

  function sync(){
    console.log('working globally1');
    console.log('working globally2');
    console.log('working globally3');


    
  }
  sync()
  
  //global scope is stack :lifo
  //withiut function we get output for global
  

