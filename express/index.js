const express=require('express');
const app=express();

app.get("/",(req,res)=>{
    res.send("Yes, Our express ban gaaaya!!....");
})
app.get("/home",(req,res)=>{
    res.send("Yes, Our express ban gaaaya!!.... Home ");
})
app.get("/about",(req,res)=>{
    res.send("Yes, Our express ban gaaaya!!....about ");
})
app.get("/content",(req,res)=>{
    res.send("Yes, Our express ban gaaaya!!....Content");
})
app.get("/ka",(req,res)=>{
    res.send("Yes, Our express ban gaaaya!!....Kaaa");
})
app.listen(5000,()=>{
    console.log("okay chal gaya haiii");
})