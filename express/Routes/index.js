const express=require('express');
const path=require('path');
const app=express();

app.use(express.json());
app.use(express.urlencoded({extended: true}));

app.get("/",(req,res)=>{
    res.sendFile(path.join(__dirname,"test1.html"));
})
const userroutes=require('./user.js');
app.use("/user",userroutes);



app.listen(5200,()=>{
    console.log("Route runnin successfully man")
})