const express=require('express');
const router=express.Router();


router.get("/list",(req,res)=>{
    res.send("Here is all the product Man");
})

router.post("/add",(req,res)=>{
    const { name, price } = req.body;

    res.send(`Product added: ${name} for ₹${price}`);
})

module.exports=router;