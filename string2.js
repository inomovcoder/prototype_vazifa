let str = "18fF."
let raqam = 0;
let harf = 0;
let  belgi = 0;


for (let i = 0; i < str.length; i++) {
    if (str[i] >= '0' && str[i] <= '9') {
        raqam++;
    }
    else if((str.charCodeAt(i) >= 65 && str.charCodeAt(i) <= 90) || (str.charCodeAt(i) >= 97 && str.charCodeAt(i) <= 122)){
        harf ++

    }
    else{
        belgi++
    }
}

console.log(raqam,harf,belgi);