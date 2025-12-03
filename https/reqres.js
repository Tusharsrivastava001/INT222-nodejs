const http=require('http');
const Server=http.createServer((req,res)=>{
    if (req.url === "/favicon.ico") {
    res.statusCode = 204;
    return res.end();
    }
    let body="";
    req.on('data',(chunk)=>{
        console.log("Chunk Length: ",chunk.length);
        body+=chunk.toString();
    })
    //req.on jab data ka ek hissa aaya hoo
    req.on('end',()=>{
        
        res.setHeader('content-type','text/plain');
        res.end("HEllo form the server");
        console.log(body);
        console.log("Hello bro from the end data aagya hai pura");
      //here we are doin somethin with the data that come from the form
        const params=new URLSearchParams(body);

        console.log("Name: ",params.get("username"));
        console.log("Email: ",params.get("email"));

    });
})

Server.listen(4000,()=>{
    console.log("Server is runnin on the port 4000");
})