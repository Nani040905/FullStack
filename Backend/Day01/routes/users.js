const express = require('express');
const routes = express.Router();

let users=[
    {
        firstName: "John",
        lastName:'Doe',
        age:30,
        email:"john123@gmail.com"
    },
    {
        firstName : 'Sai',
        lastName: 's',
        age: 25,
        email: 'sai123@gmail.com'
    },
    {
        firstName: "Jane",
        lastName: "Doe",
        age: 28,
        email: "jane123@gmail.com"
    },
    {
        firstName: "Alice",
        lastName: "Smith",
        age: 32,
        email: "alice123@gmail.com"
    }
];

// GET Request  -  to get all users on localhost:5000/users/
routes.get('/' , (req,res) =>{
    res.send(users);
});

// localhost:5000/users/sai123@gmail.com   in this /sai123@gmail.com is params
routes.get('/:email',(req,res)=>{
    const email = req.params.email;
    const user = users.find(u => u.email === email);
    res.send(user);
});

routes.delete('/:email',(req,res)=>{
    const email = req.params.email;
     users = users.filter(u => u.email !== email);
    res.send(`User with email ${email} deleted successfully`);
});



module.exports=routes;


/*

[2, 4, 6, 8, 10, 3, 7, 9]

map
filter
find

arr2= arr1.filter( num => num % 2 === 0 ) //gives even nums
arr3= arr1.filter( num => num % 2 !== 0 ) //gives odd nums
arr4= arr1.map( num => num * 2 ) //doubles each num
arr5= arr1.find( num => num > 5 ) //finds first num > 5

*/