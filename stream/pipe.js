const fs=require('fs');

const readstream=fs.createReadStream("output.txt");
const writestream=fs.createWriteStream("data.txt");

readstream.on('pipe',()=> console.log("Piping started man"));
readstream.on('unpipe',()=>console.log("Unpipin started"));

readstream.pipe(writestream);

setTimeout(()=>{
    readstream.unpipe(writestream);
    console.log("Unpipe ho gaya")
},4000)