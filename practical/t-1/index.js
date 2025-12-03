const fs=require('fs');


const data=fs.readFileSync("user.json",'utf-8');
const data1=JSON.parse(data); //into the object
console.log(JSON.parse(data));



data1.forEach((ele)=>{
    console.log(ele.name);
})