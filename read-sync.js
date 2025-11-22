const fs=require('fs')
// console.log(fs);

console.log('start program ...');
try {
    const data=fs.readFileSync('./data/dairy.txt','utf-8')
    console.log(data);
    // console.log('hi');
} catch (error) {
    console.log(error.message);
}

console.log('Finished Program!');