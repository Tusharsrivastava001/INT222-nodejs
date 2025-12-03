const { create } = require('domain');
const fs=require('fs');
const gzip=require('zlib');

const input=fs.createReadStream("students.json");
const zgip=gzip.createGzip(); //machin bana rahe hai 
const output=fs.createWriteStream("students.json.gz");

input.pipe(zgip).pipe(output);

output.on("finish",()=>{
    console.log("Successfully aagaya hai dataaa");
    const gunzip=gzip.createGunzip();
    const decompress=fs.createReadStream("students.json.gz");
    const free=fs.createWriteStream("new.json");

    decompress.pipe(gunzip).pipe(free);

})