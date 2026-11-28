const express = require('express');
const app = express();
const port = 3000;

app.use(express.json())

let users = [];


  //Create
app.post('/create',(req,res)=>{
  let body = req.body

  users.push(body)

  res.send(users);
})
//get - Read
  app.get("/",(req,res)=>{
    res.send(users)
  })

  app.listen(port,()=>{
    console.log("Yes port is working")
  })