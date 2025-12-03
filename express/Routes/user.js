const express=require('express');

//here we are creating the routin man 
const router=express.Router();

router.get("/profile",(req,res)=>{
    res.send("Welcome to the user profile");
});

router.post("/register",(req,res)=>{

    const {name,password}=req.body;

   res.send(`user registration ${name} and ${password}`);
});

module.exports=router;