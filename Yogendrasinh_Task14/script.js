let n=153;

let sum=0;
for(let i=0;i<n;i++){
    sum+=i;
}
console.log(sum);

for(let i=1;i<=10;i++){
    let val=n*i;
    console.log(n,"X",i,"=",val); 
}

let Isprime;
for(let i=2;i<n;i++){
    if(n%i==0){
        Isprime= "No";
        break;   
    }
    else{
        Isprime= "Yes";
    }
}
console.log("Is it an Prime Number?",Isprime);

let factors = [];
console.log("Factors:");
for(let i = 1; i <= n; i++) {
    if(n % i == 0) {
        factors.push(i);
    }
}
console.log(factors.join(", "));

let num=n;
let digitsum=0;
while(num!=0){
      let last=num%10;
      digitsum+=last;
      num = Math.floor(num / 10);
}
console.log("sum of all digits is :",digitsum);

let count = n.toString().length;
let num1=n;
let sum1=0;
while(num1 != 0) {
    let last = num1 % 10;
    sum1 += Math.pow(last, count);
    num1 = Math.floor(num1 / 10);
}
if(sum1 == n) {
    console.log("Is it an Armstrong Number? Yes");
}
else {
    console.log("Is it an Armstrong Number? No");
}