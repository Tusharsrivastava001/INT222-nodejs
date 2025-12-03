const express=require('express');

const path=require('path');
const app=express();
app.use(express.urlencoded({extended: true}));


//here we are just server the file like when the user open the / or home page it will open the
//html file
app.get("/",(req,res)=>{
    res.sendFile(path.join(__dirname,"test1.html"));
})
app.post("/login",(req,res)=>{
    console.log(req.body);
    console.log("Data from the form come successfully ma");
    res.send("yes we received the data from the Form bro"+JSON.stringify(req.body));
})
app.listen(2000,()=>{
    console.log("Done chal gay ")
})
