const fs=require('fs')

console.log('start program');

fs.readFile('./data/dairy.txt','utf-8',(error,data)=>{
    if(error){
        console.error(error.message)
    }
    console.log(data);
})

console.log('finished Program!');