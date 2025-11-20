let num =2;
if(num==2){
    console.log("NUmber is", num);
}else{
    console.log("Number is not",num);
}
let number = 7;

if(number==1){
    console.log("DAy is MOnday")
}
else if(number ==2){
 console.log("Day is Tuesday");
}
else if(number ==3){
 console.log("Day is Wednesday");
}
else if(number==4){
 console.log("Day is ThursDay");
}
else if(number ==5){
 console.log("Day is friday");
}
else if(number ==6){
 console.log("Day is staurday");
}
else if(number ==7){
 console.log("Day is sunday");
}
else{
    console.log("Invalid number");
}

for(let i=0;i<5;i++){
    console.log("Hello");
}
for(let i=0;i<=5;i++){
    let res=i*i;
    console.log(res);
}
let number1=1;
while(number1<=5){
    let res=number1*number1;
    console.log(res);
    number1++;
}
let i=1;
do{
    let res=i*i;
    console.log(res);
    i++;
}while(i<=5);

let arr=[2,4,6,8,10];
for(let i=0;i<arr.length;i++){
  console.log(arr[i]);
}

let student={name: "mahesh",roll: 599};
for(let details in student){
     console.log(student[details]);
}


function multiplicationTable(num) {
   
    for(let i=1;i<10;i++){
        mul=num*i;
        console.log(mul);
    }
    
}
multiplicationTable(5);
function reverseCountdown(n) {
    let result = [];
    while (n >= 1) {
        result.push(n);
        n--;
        console.log(result);
    }
    
}
reverseCountdown(50);

 function printEven(){
    let count=0;
    for(let i=10;i<45;i+=2){
        console.log(i);
        count++;
    }
    console.log("no.of Even "+count);
 }
 printEven();

 
 function multiply() {
    if (arguments.length === 0) {
        return "No arguments provided";
    } else if (arguments.length === 1) {
        return arguments[0];
    } else {
        var result = 1;
        for (let i = 0; i < arguments.length; i++) {
            result = result * arguments[i];
        }
        return result;
    }
}


  console.log(multiply(2,5));

 

