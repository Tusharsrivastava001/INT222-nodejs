const fs=require('fs').promises;
async function main(){
    //here we can use await kar sakte hia 
    try{
        await fs.writeFile("data.txt","Hello world from the data Man");
        const data=await fs.readFile("data.txt",'utf-8');

        console.log(data);

    }
    catch{
         console.log("Error aya:", err);
    }
}
main();  // here we have to make the call of that function because await always work with
// isnde the function