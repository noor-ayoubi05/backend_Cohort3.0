const express = require('express');
const app = express();
const port = 3000;

//middleware for acepting json data
app.use(express.json())

let users = [];


  //Create
app.post('/create',(req,res)=>{
  let body = req.body

  users.push(body)
  res.send("User saved successfully");
})

//get - Read
  app.get("/",(req,res)=>{
    res.send(users);
  })

  //Update
  app.put("/update/:id",(req,res)=>{
    let {id} = req.params;
    let {name} = req.body;

    let updatedUser = users.map((val)=>
      val.id === id ? {...val,name} : val
    )
    users = updatedUser
    res.send(updatedUser);
  })

  //Delete
  app.delete("/delete/:id",(req,res)=>{
    let {id} =  req.params;
    let userData = users.filter((val)=>val.id !== id);
    users = userData;
    res.send(userData);
  })

  app.listen(port,()=>{
    console.log("Yes port is working")
  })