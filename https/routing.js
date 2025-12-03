const http=require('http');

const server=http.createServer((req,res)=>{
    const {method,url}=req;
    console.log(req.method);
    console.log(req.url);


    if(method=='GET' && url==='/'){
        res.writeHead(200,{
            'content-type':'text/html'
        });

        res.end("Hello from the Home");
        return;
    }
    if(method==='GET' && url==='/about'){
        res.writeHead(200,{
            'Content-Type':'text/html'
        });

        res.end("This is the about Page man");
        return;
    }
    if(method==='GET' && url==='/content'){
        res.writeHead(200,{
            'Content-type': 'text/html'
        });
        res.end("Twerhis is the content Page man");
        return;
    }

    //here is the POST method
    if(method==='POST' && url==='/route'){
        let body='';

        req.on('data',(chunk)=>{
            body+=chunk.toString();
        })

        req.on('end',()=>{
            const params=new URLSearchParams(body);

            const username=params.get('username');
            const email=params.get('email');
            res.writeHead(200,{
                'content-type':'application/json'
            });
            res.end(JSON.stringify({
                message : "AAGYA HAI",
                username: username,
                email: email
            }));
            console.log("Sara Data aaa chuka hai phir toh");
        })
    
    return;
    }

    res.writeHead(404,{'content-type':'text/html'});
    res.end("Rute nhi mila broo");
});

server.listen(8000,()=>{
    console.log("Hello");
})