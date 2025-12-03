const express=require('express');
const router=express.Router();


router.get("/profile",(req,res)=>{
      res.send("User Profile Page");
})

router.post("/register",(req,res)=>{
    const {name , email}=req.body;
    res.send(`
        <h1>Registration Success</h1>
        <p>Name: ${name}</p>
        <p>Email: ${email}</p>
        `);
})

module.exports=router;
