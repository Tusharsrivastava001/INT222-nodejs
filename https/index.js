const http=require('http');


const Server=http.createServer((req,res)=>{
    console.log(req.url);
    console.log(req.method);
    console.log(req.headers);
    res.statusCode=200;
    //here we are tellin the browser which form me hai data
    res.setHeader('content-type','text/plain');


    res.end("hello world abb data aas gaya from here do noot send anythin to the browser");
});


const PORT=3000;

Server.listen(PORT,()=>{
    console.log("Server is runnign ok on the port");
})

