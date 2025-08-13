const prompt = require('prompt-sync')()

let num1 = prompt("Enter a number first: ")
if (num1%2==0 && num1%3==0){
    console.log (" Number is divided  by 2 and 3 ")
}else if(num1%2==0){
        console.log("Number is divided by only 2 ")
    }
    else if(num1%3==0){
        console.log("Number is divided by only 3 ")
    }
else{
    console.log("Number is not a divided by 2 and 3 ")
}


//prime number 
let n1= prompt("Enter a number:")
let isPrime=true
if(n1<=1){
    console.log("is not prime number ")
}else{
    for(i=0;i<n1;i++){
        if(n1%i==0){
            isPrime=false
        }else{

        }
}
if (isPrime){
    console.log(" Number is prime ")
}else{
    console.log("It is a not prime Number")
}

}

//factorial number
let n2=prompt("Enter Number ::")
let fact=1
for(i=1 ;i<=n2;i++){
fact*=i
} 
 console.log("factorial",n2,"is ",fact)
    