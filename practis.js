// 1. use for loop
// 2 . use if and gives condition array is grater than largest number 
// 3. compare second largest is equal to largest number 
// 4.print largest number  in a array
// 5.then gives else if then written condition compare the new array
// it retuns condition array is grater than secondlargest and array is not equals to largest number
// 6.print secondlargest number in  array.
// then console  the second largest number .


// for (let i = 0; i>arr1.length;i++){
// if(arr1[i]>largest){
// secondlargest=largest;
// largest=arr[i];
// }else if(arr1[i]> secondlargest && arr1[i]!==largest){
// secondlargest=arr1[i];
// }
// else{consol.log("second largest number =",secondlargest)
// }
// }

//1.prime number checker 
function isPrime(num){
    if (num <=1)return false;
    for(i=2;i<num;i++){
        if(num%i===0)return false;
    }
    return true;
}
console.log(isPrime(8))



//2 reverse string
function reverseString(str){
let reversed = "";
for(let i =str.length-1;i>=0;i--){
    reversed += str[i];

}
return reversed;
}
console.log(reverseString("Rutuja"))


//3.factorial using recursion

function factorial(n){
    if(n===0|| n===1)return 1;
    return n* factorial(n-1);
}
console.log(factorial(7))


//4 check string is palindrome
function isPalindrome(str){
    let reversed = "";
    for(let i =str.length-1;i >= 0;i--){
        reversed += str[i];
    }
return str ===reversed

}
console.log(isPalindrome("madam"))

//5 generate fibonacci sequence
function generateFibonacci(n){
 let fib =[0,1];
 for(let i=2; i<n ;i++){
    fib.push(fib[i-1]+fib[i-2]);
 }
 return fib.slice(0,n)
}
console.log(generateFibonacci(7));





// 6 find second largest number 
function secondlargest(arr){
    let max =-Infinity,second=-Infinity;
    for(let num of arr){
        if (num >max){
            second=max;
            max=num ;
        }else if (num >second && num <max){
            second=num;
        }
    }
    return second
}
console.log (secondlargest([4,7,78,98,6,5]))

// 7 count vowels in the string
function countVowels(str){
    let count =0;
    let vowels ="aeiouAEIOU";
    for(let char of str){
        if (vowels.includes(char)){
            count++;
        }
    }
    return count;
}
console.log(countVowels("Hellow Rutuja"))
// 8 Remove duplicates from  an array
function removeDuplication(arr){
    let unique =[];
    for(let item of arr){
        if(!unique.includes(item)){
            unique.push(item)
        }
    }
    return unique;

}
console.log(removeDuplication([1,2,3,4,4,5,2,2,2,2,2,4,5,6,5,5,6,5]))

// 9sort  array without using sort method
function sortWithoutSortMethod(arr){
    for(let i=0;i<arr.length;i++){
        for(let j=i+1;j<arr.length;j++){
            if(arr[i]>arr[j]){
                [arr[i],arr[j]]=[arr[j],arr[i]];
            }
        }
    }
return arr;
}
console.log(sortWithoutSortMethod([3,6,7,9,5,4,3,2,6,1]))

// 10 Sum numbers divisible by 3 or 5

function sumDivisionBy3or5(arr){
    let sum =0;
    for (let num of arr){
        if (num % 3===0|| num %5===0){
            sum +=num;
        }
    }
    return sum
}
console.log(sumDivisionBy3or5([1,5,6,10,12,15]))

// 11 Check if a year is leap year

function isLeapYear(year){
    return(year %4 ===0 && year %100 !== 0)||(year % 400 ===0);

}
console.log(isLeapYear(2024))


//12 count words in  a sentence

function countWords(sentence){
    let words = sentence.split(/\s+/);
    return words.length;

}
console.log(countWords("Hello world from javaScript"))


//13. GCD 
function findGCD(a,b){
    while (b !==0){
        let temp=b;
        b= a%b;
        a=temp;
    }
    return a;
}
console.log("GCD of 48 and 18 is :",findGCD(48 ,18))

// 14 longest Word in a string 
function findLongestWord(str){
    let words= str.split(" ")
    let longest =" ";
    for(let word of words){
        if(word.length>longest.length){
            longest=word
        }
    }
    return longest
}
console.log ("Longest word", findLongestWord("thank You fo the good yo gives more apporchinitis  in my life "))


// capitalize first letter of each word

function capitalizeWord(sentence){
let words = sentence.split(" ");
let result = words.map(word=> word.charAt(0).toUpperCase() + word.slice(1))
return result.join(" ");
}
console.log("capitalized Sentence :",capitalizeWord("hello world from javaScript"))

// Flatten a nested array

function flattenArray(arr){
    return arr.flat(Infinity);

}
console.log("Flattened Array", flattenArray([67],[2],[3],[4],[5]))


// Check Two string is anagrams
function areAnagrams(str1,str2){
    let s1 =str1.split("").sort().join("")
    let s2 = str2.split("").sort().join("");
    return s1 === s2;
}
console.log(areAnagrams("Rutuja","Pooja"));

//count Occurrences in an array

function countOccurrences(arr,value){
let count = 0;
for (let item of arr){
    if (item === value){
        count++;
    }
}
return count;
}
console.log("Number of 2s",countOccurrences([1,2,2,3,4,3,2,2,2,4,5,],2))

// 19. shuffle array 
function shuffleArray(arr){
for (let i= arr.length-1; i>0;i--){
    let j=Math.floor(Math.random()*(i+1));
    let temp = arr[i];
    arr[i]=arr[i];
    arr[i]=arr[j];
    arr[j]=temp
}
return arr 
}
console.log("Shuffled Array",shuffleArray([1,2,4,6,7,8]))

// 20  remove all Falsy values from Array 
function removeFalsyValues(arr){
    return arr.filter(Boolean);
}
console.log("Array without falsy values:",removeFalsyValues([0,1,"", "Rutuja",null,4,7,false]))
