const express=require('express');
const app=express();
const path=require('path');
//here are doin the parsin man 

app.use(express.json());
app.use(express.urlencoded({extended: true}));


// Static folder for HTML pages
app.use(express.static(path.join(__dirname, "public")));


//Route ko import kar rahe hai 
const userroute=require('./routes/userRoute');
const productroute=require('./routes/product');
const auth=require('./routes/auth');

//aur yaha par us route ko ouse kar rahe hai 
app.use("/user",userroute);
app.use("/product",productroute);
app.use("/auth",auth);

app.listen(4000,()=>{
    console.log("Everythin is working fine bro at 4000");
})