const express = require("express");
const router = express.Router();

// Login page
router.get("/login",(req,res)=>{
    res.send("login.html",{root: "./public"});
});


router.post("/login",(req,res)=>{
    const {email,password}=req.body;
     if (email === "admin@gmail.com" && password === "123") {
        res.send(`<h1>Welcome Admin!</h1>`);
    } else {
        res.send(`<h1>Invalid credentials</h1>`);
    }
});

module.exports=router;