const data = require('fs').readFileSync(0, 'utf-8').trim().split('\n');
const x = parseInt(data[0]);

// Write your solution here.
// Print "true" if x is a palindrome, otherwise print "false".
// function isPalindrome(x){
//     if(x < 0) return false;
//     let numToStr = x.toString();
//     if(numToStr[numToStr.length - 1] === "0" && numToStr.length > 0 ) return false; 
//     return true;
// }

//without str
function isPalindrome(num){
  let reversed = 0
  let original = num;

  while(num > 0){
    let digit = num % 10;
    reversed = reversed * 10 + digit;
    num = Math.floor(num / 10);
  }

  return original === reversed;
}


console.log(isPalindrome(x))