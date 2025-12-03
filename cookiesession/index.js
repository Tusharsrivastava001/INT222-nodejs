const cookiesession=require('cookie-session');
const express=require('express');
const app=express();
app.use(cookiesession({
    name:'session',
    keys:['secret1','secret2'],
    maxAge: 24*60*60*1000
}))

app.get("/login",(req,res)=>{
    req.session.user="Tushar"
    res.send("Logged in, session set!");
})

app.get("/dashboard",(req,res)=>{
    if(req.session.user){
        res.send(`Welcome ${req.session.user}`);
    }
    else res.send("Not logged in");
});
app.get("/logout",(req,res)=>{
    req.session=null;
    res.send("Log out hoo gayaa");
})
app.listen(4000,()=>{
    console.log("Session chal gaya hai")
})