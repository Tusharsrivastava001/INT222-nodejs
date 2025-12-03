const express=require('express');
const app=express();
function logger(req,res,next){
    console.log("Request aayyi hai ");
    next(); //allow kar rahe hai aage jane ke liye 
}
//here we are 
app.use(logger); //here are ON middleware 
//fo for the specific path
app.use("/about",logger);
app.get("/",(req,res)=>{
    res.send("Home page par aagay hai");
});

app.all("/content",(req,res,next)=>{
    console.log("accessin the conten with all http method");
    next();
})
app.get("/about",(req,res)=>{
    res.send("about page par aagay hai");
});

app.get("/content",(req,res)=>{
    console.log(req.url);
    res.send("content page par aagay hai");
});

app.listen(8000,()=>{
    console.log("Server chal raha at 8000");
});