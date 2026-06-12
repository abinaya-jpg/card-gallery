let str = "100";

let num = Number(str);

console.log(num);
console.log(typeof num);




try{

    let password = "abc123";

    if(password.length < 8){

        throw "Password must contain at least 8 characters";
    }

    console.log("Valid Password");
}
catch(error){

    console.log(error);
}


try{

    let email = "abi.gmail.com";

    if(!email.includes("@")){

        throw "Invalid Email";
    }

    console.log("Valid Email");
}
catch(error){

    console.log(error);
}






