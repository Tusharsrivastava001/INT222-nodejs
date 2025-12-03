const fs=require('fs');
//here is readstream man
const readstream=fs.createReadStream("data.txt",'utf-8');
readstream.on("data",(chunk)=>{
    console.log("Chunks aa rahe hai: ",chunk);
})
readstream.on("end",()=>{
    console.log("Successfully aagay data bro");
});
readstream.on("error",()=>{
    console.log("Error aagaya hai br");
});

const writestream=fs.createWriteStream("output.txt");
writestream.write("Line 1");
writestream.write("\nLine 2");



//if we want to copy the file of one to the other 

readstream.pipe(writestream);