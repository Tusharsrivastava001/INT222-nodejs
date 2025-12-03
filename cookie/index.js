const fs=require('fs');
const cookieparser=require('cookie-parser');
const express=require('express');

const app=express();

app.use(cookieparser());
app.get("/parser",(req,res)=>{
    res.cookie("Username","Tushar");
    res.send("Cookie is created bro");
});
app.listen(4000,()=>{
    console.log("Cookie is set");
})