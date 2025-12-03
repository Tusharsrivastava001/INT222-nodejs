const fs=require("fs");
const zlib=require('zlib');
//this useded in compressin n decompressin the File

//compressin the file
const input=fs.createReadStream("output.txt");
const gzip=zlib.createGzip();
const out=fs.createWriteStream("notes.txt.gz");
input.pipe(gzip).pipe(out);
out.on("finish",()=>{
    console.log("Finish ho gaya compress");
})

//here hamse yaha par zib kar diya hai 
//decompressin the file
//at the same time karne me time issue aata jata hai toh
//i used the time out that after some time it decompress the dat 
setTimeout(()=>{
    const decom=zlib.createGunzip(); // This is used to decompress the data using Gunzip
    const read=fs.createReadStream("notes.txt.gz"); 
    const decompress=fs.createWriteStream("bigfile.txt");

    //now here is the magic

    read.pipe(decom).pipe(decompress);
},4000)


