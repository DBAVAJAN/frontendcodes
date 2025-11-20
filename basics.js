let x=20;
var z = 30;
const ds="Mahesh";
console.log(x+z);
console.log(ds);
function greet(){
console.log("HI WELCOME TO JAVA SCRIPT");
}
greet();

function add(){
    let a =20;
    let b=30;
    let c= a+b;
    console.log(c);
}
function sub(num1 ,num2){
    let subs = num1-num2;
    console.log(subs);
}
function  mul(num1, num2){
    let result=num1*num2;
    return result;
}
function divide(){
    let num1=90;
    let num2=8;
    let div = num1/num2;
    return div;
}
add();
sub(100,30);
let c =mul(45,7);
console.log(c);
let d = divide();
console.log(d);
function addition(... args){
    console.log(args.length)
}
addition(1,234,655);

function sum(...args){
    let sum=0;
    for(let i=0;i<args.length;i++){
        sum=sum+args[i];
    }
    console.log(sum);
}
sum(6,6,4,3,6,32,56,"hhdhd");

let sqr = ()=>
{
    let a=2
    let result=a*a;
    console.log(result);
}
sqr();
let sqr1 = ()=>
{
    let e=3;
    let result=e*e;
    console.log(result);
}
sqr1();
let sqre =(a)=>{
     let result=a*a;
     console.log(result);
}
sqre(6);
let s =(a)=>{
    return a*a;
}

console.log((5));
let s2 =(a,b)=>{
      return a*b;
}
console.log(s2(34,56));

let a;
console.log(typeof(a));
a=10;
console.log(typeof(a));
a='k';
console.log(typeof(a));
a="KOdnest";
console.log(typeof(a));
a=true;
console.log(typeof(a));
let gh=[2,32,34,33];
console.log(typeof(gh));
let cd=Array.isArray(gh) ;
console.log(typeof cd);
console.log(cd);
 