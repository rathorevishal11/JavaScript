try{
    console.log(num)
}
catch(error){
    console.error("An error occured: ",error.message)
}

// try{
//     const response = fetch("Json");

//     console.log(response);

//     const data = response.json();

//     console.log(data);
// }

// catch(error){
//     console.error("Error: ",error.message)
// }

// async function getData(){
//     try{
//         const response = await fetch("link");

//         console.log(response);

//         const data = await response.json();

//         console.log(data);
//     }
//     catch(error){
//         console.error("Error: ",error.message);
//     }
// }

// getData();


// fetch("link")
//     .then(response=>{
//         console.log(response)
//         return response.json()
//     })

//     .then(data=>console.log(data))
//     .catch(error=>console.error("Error: ",error.message));



//Scope
//Global scope
//Function scope
//block scope


let n=10;

function display(){
    console.log(n)
}
display()

function disp(){
    console.log(n)
    if(n){
        let n2=20
        console.log(n2)
    }
}
disp()


//Hoisting

console.log(number)
var number = 20;


//function hoisting

show()
function show(){
    console.log("Hello")
}
