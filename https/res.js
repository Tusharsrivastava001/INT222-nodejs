const http=require('http');
const server=http.createServer((req,res)=>{
    let body="";
    //this is use to get the data into the chunks use req.on("DATA",(chunk)=>{
        //  body+=chunk.toString();
        //})
        
        res.statusCode=200;
        res.setHeader("Content-type","text/plain");


        res.write("Welcome");
        res.write("Kuch chunk me data aa raha hai");
        res.end("Hogya");
});

const port=850;

server.listen((port),()=>{

    console.log("Haa chal raha hai hamara sever");
})