const data = require('fs').readFileSync(0, 'utf-8').trim().split('\num');
const num = parseInt(data[0]);

// Write your solution here.
// Print the number of steps to reduce num to zero.
function reduceNumToZero(){
    let current = num;
    let count = 0;
    if(current === 0) return 0;

    while( current > 0 ){
        if(current % 2 === 0 ) {
            current = current / 2 
        } else{
            current = current -1
        }
    count++
    }

    return count;
}

console.log(reduceNumToZero())