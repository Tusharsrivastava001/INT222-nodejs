const express=require('express');
const path=require('path');
const app=express();

app.use(express.json());
app.use(express.urlencoded({extended: true}));

app.get("/",(req,res)=>{
    res.sendFile(path.join(__dirname,"test1.html"));  
})

app.post("/login",(req,res)=>{
    const {name,password}=req.body;

    console.log(name+" "+password);
    res.send(`This is your ${name} and ${password}`);
})

app.listen(5000,()=>{
    console.log("Welocome to 5000 server runnin bro");
})