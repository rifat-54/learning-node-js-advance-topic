const fs=require("fs")

fs.writeFileSync("./output/temp.txt","temp file created")

console.log('temp file created');

// const isExit=fs.existsSync("./output/temp.txt")
// console.log(isExit);

if(fs.existsSync("./output/temp.txt")){
    console.log("file Exit");
    fs.unlinkSync("./output/temp.txt")

}

try {
    fs.unlinkSync("./output/temp.txt")
    console.log("file deleted");
} catch (error) {
    console.error(error.message);
}

fs.writeFileSync("./output/temp2.txt","temp 2 file created")
console.log('temp 2 file created');

try {
    fs.unlinkSync("./output/temp2.txt")
    console.log("temp 2 file delted !");                
} catch (error) {
    console.log(error.message);
}

console.log("tast finished !");