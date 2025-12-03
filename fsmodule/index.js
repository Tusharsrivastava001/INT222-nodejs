const fs=require('fs');
//this is sychronous way of the writn the fsread 
//it block the other until it finish the one request
const data=fs.readFileSync("test1.txt",'utf-8');
console.log(data);

//here is the Ayschrounous way
//readfile jo Ayshrounos this work for the callback okay
fs.readFile("test1.txt",'utf-8',(err,data)=>{
    if(err) console.log("Erro aagay hai");
    console.log("Data aagay hai ",data);
});

//here about the WriteFil

fs.writeFile("write.txt","Hello bro from the write file ",(err)=>{
    if(err) return console.log(err);
    console.log("FILE written succesfully man");

    fs.appendFile("write.txt","so here we are addin content using fs.appended",'utf-8',(err)=>{
    if(err) return console.log(err);
    console.log("Append ho gaya hai bro");
    });
});

fs.appendFileSync("test1.txt","bas Synchronus way");

fs.unlink("del.txt",(err)=>{
    if(err) return console.log("file not found");
});

fs.writeFileSync("new.txt","utf-8");
fs.renameSync("new.txt","update.txt");