let str = require('fs').readFileSync(0, 'utf-8');

let count = 0;

for (let i = 0; i < str.length; i++) {
    if (str[i] >= '0' && str[i] <= '9') {
        count++;
    }
}

console.log(count);