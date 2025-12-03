const fs=require('fs');

const name={
    name: "Tushar",
    age: 21
};
fs.writeFileSync("user.json",JSON.stringify(name,null,4));


const data=fs.readFileSync("user.json",'utf-8');
console.log(typeof(data));


const obj=JSON.parse(data);

obj.age=18;
console.log(obj.age)

console.log(obj);
console.log(name);