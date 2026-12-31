var a=10;
console.log(a);

var a = 20;
console.log(a);

a=30;
console.log(a);

const b =10;
console.log(b);

let c=10;
console.log(c);

c=20;
console.log(c);

let x=10,y=5;

console.log(x+y);
console.log(x-y);
console.log(x*y);
console.log(x/y);
console.log(x%y);
console.log(x**y);

let z=10;
z+=5;
z-=3;
z*=2;
z/=4;
console.log(z);

let d=10,e=20;
console.log(d == e)
console.log(d != e)
console.log(d > e)
console.log(d < e)
console.log(d >= 10)
console.log(d <= 20)

let p=true,q=false;
console.log(p&&q);
console.log(p||q);
console.log(!p);

let born=18;
let result = (born >= 18) ? "Adult" : "Minor";
console.log(result)

let age=18;
if(age>=18){
    console.log("Vote")
}
else{
    console.log("Not Vote")
}


let marks=75;
if(marks >=90){
    console.log("Grade A")
}
else if(marks >=60){
    console.log("Grade B")
}
else if(marks >=33){
    console.log("Grade C")
}
else{
    console.log("failed")
}

let day=2;
switch(day){
    case 1:
        console.log("monday")
        break
    case 2:
        console.log("tuesday")
        break
    default:
        console.log("Other day")
}


for(let i=1;i<=10;i++){
    console.log(i)
}

let i=1;
while(i<=5){
    console.log(i)
    i++
}


let start=1;
do{
    console.log(start)
    start++
}while(start<=8);

for(let i=1;i<=10;i++){
    if(i==5){
        break
    }
    console.log(i)
}


for(let i=1;i<=10;i++){
    if(i==5){
        continue
    }
    console.log(i)
}

function checknum(num){
    if(num>0){
        return "Positive"
    }
    return "equal to zero or negative"
}

const n = checknum(9)
console.log(n)

function fun(){
    console.log("Welcome")
}
fun()

function fun1(name){
    return "Hello" + name;
}
const value = fun1("Ram")
console.log(value)


const r=(name) =>"Hello" + name
console.log(r("Ram"))


function fun2(name="Ram"){
    return "Hello " + name
}
console.log(fun2())
console.log(fun2("Rahul"))

const rslt=function(name){
    return "Hello "+name
}
console.log(rslt("Ram"))


function user(name,callback){
    console.log(name)
    callback()
}
user("Ram",()=>console.log("Done"))