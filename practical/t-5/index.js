const express=require('express');
const app=express();
//Q-1 Custom Logger Middleware
function Logger(req,res,next){
    const method=req.method;
    const url=req.url;
    const time=new Date().toISOString();
    console.log(`${method} ${url} at ${time}`);
    next();
}

app.use(Logger);

app.get("/home",(req,res)=>{
    res.send("This is the Home page");
});
app.listen(7000,()=>{
    console.log(
        "Server chal raha hai at 7000 pe"
    );
})
