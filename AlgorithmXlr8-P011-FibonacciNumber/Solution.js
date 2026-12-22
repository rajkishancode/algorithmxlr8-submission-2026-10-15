const data = require('fs').readFileSync(0, 'utf-8').trim().split('\n');
const n = parseInt(data[0]);

// Write your solution here.
// Print F(n).
function fibonacci(n){

let a = 0;
let b = 1;
if(n == 0) return 0;
for(let i = 2; i <= n; i++){
    let next = a + b;
    a = b
    b = next
}
return b;
}
console.log(fibonacci(n))