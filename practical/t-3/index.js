const fs=require("fs");


const readstream=fs.createReadStream("out.txt");
const writestream=fs.createWriteStream("new.txt");


readstream.on("data",(chunk)=>{
    console.log("Chunked aar haia",chunk.toString());
})
readstream.on("end",()=>{
    console.log("Data succesfull aagay ");
});

readstream.pipe(writestream);