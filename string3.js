let str = "sardorrrrrr"
let b = 'r'
let count = 0;
for(let i=0;i<str.length;i++){
    if(str[i] == '/n' || str[i] == '\r'){
        continue
    }
    if(str[i] === b){
        count ++
    }
}

console.log(count)