const express=require('express');
const app=express();

app.all("/home",(req,res,next)=>{
        console.log("accessin the conten with all http method");
    next();
})

app.get("/home",(req,res)=>{
    res.send("secire kar diay");
});
app.listen(4000,()=>{
    console.log("Server chal rahaa hai");
});