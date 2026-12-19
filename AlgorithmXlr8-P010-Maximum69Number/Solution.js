const data = require('fs').readFileSync(0, 'utf-8').trim().split('\n');
const num = data[0].trim();

// Write your solution here.
// Print the maximum number after changing at most one digit 6 to 9.

let numToString = num.toString();
let maxNum = "";
for(let i = 0; i < numToString.length; i++){
   if(numToString[i] == "6"){
     maxNum += "9";
     break;
   }else{
    maxNum += numToString[i]
   }
}
if(maxNum.length < numToString.length){
    maxNum += numToString.slice(maxNum.length);
}

console.log(maxNum)