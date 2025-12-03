const fs=require('fs');


const newstudnets={
    name: "Tushar",age:89
}
//this we have add in the json 
fs.readFile("user.json",'utf-8',(err,data)=>{
    if(err) console.log(err);

    const students=JSON.parse(data);
    students.push(newstudnets);

    console.log(students);
});

