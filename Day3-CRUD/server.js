const express = require('express');
const app = express();
const port = 3000;

app.use(express.json())

let users = [
    { id: 1, name: 'John Doe', email: 'john@example.com' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com' }
  ];
  //Create
app.post('/create',(req,res)=>{
  let body = req.body

  res.send(body);
})
//get - Read
  app.get("/",(req,res)=>{
    res.send(users)
  })

  app.listen(port,()=>{
    console.log("Yes port is working")
  })