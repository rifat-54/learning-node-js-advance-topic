const fs =require('fs')

const content1='this is new syncronous \n syncronuus file is created !'

try {
    fs.writeFileSync('./output/test-sync.txt',content1)
    console.log('sync file writted!');
} catch (error) {
    console.error(error.message)
}


const content2=' this is asuncronous file \n new asyncronous file is crated!!'

fs.writeFile('./output/test-async.txt',content2,(error)=>{
    if(error){

        console.error(error.message);
    }else{
        console.log('file written asyncronously');
    }
})