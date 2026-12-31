const users = ["Ram","Rohit","Yashraj","Raj"]

//ForEach
users.forEach(user=>console.log(user))

//map
const upperCaseUserValue = users.map(u=>u.toLocaleUpperCase())
console.log(upperCaseUserValue)


//filter

const filteredValue=users.filter(user=>user=="Raj")
console.log(filteredValue)

const filteredValue1=users.filter(user=>user=="Rohit")
console.log(filteredValue1)


const obj=[{
    id:1,
    name:"Ram",
    email:"ram@gmail.com"
    },
    {id:2,
    name:"Rahul",
    email:"rahul@gmail.com"
    },
    {id:3,
    name:"Rohit",
    email:"rohit@gmail.com"
    }
]

obj.forEach(user=>console.log(user))

obj.forEach(user=>console.log(user.name))
obj.forEach(user=>console.log(user.id))
obj.forEach(user=>console.log(user.email))

const upperCaseUserValue2=obj.map(u=>u.name.toLocaleUpperCase())
console.log(upperCaseUserValue2)


const filteredValue2=obj.filter(user=>user.name==="Rohit")
console.log(filteredValue2)

const filteredValue3=obj.filter(user=>user.name==="Ram")
console.log(filteredValue3)


//JavaScript Closure

function outer(){
    let count=0
    console.log(count)
    return function inner(){
        ++count;
        console.log(count)
    }
}

const counter=outer()
counter()
counter()
counter()

