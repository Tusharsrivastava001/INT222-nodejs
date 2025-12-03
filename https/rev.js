const http=require('http');

const server=http.createServer((req,res)=>{

    res.write(200,{
        "content-type":'text/html'
    });
    res.write("chunk\n");
    res.write("line 2");
    res.end("Done");
})

server.listen(8000,()=>{
    console.log("chal rahah hai sahi");
})
