const fs=require("fs")

//! here create file every write time
// fs.writeFileSync("./output/app.log","Application started...")
console.log('file created');

//? append file every run time
const longEntry1=`\n ${new Date().toISOString()} user logged in`
fs.appendFileSync("./output/app.log",longEntry1)
console.log('append 1 finished');

const logEntry2=`\n ${new Date().toISOString()} User fached data !`
fs.appendFileSync("./output/app.log",logEntry2)

console.log('task complited !');