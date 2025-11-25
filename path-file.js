const path=require("path")

// console.log(path);

console.log("file name: ",__filename);
console.log("Deroctry name: ",__dirname);

const newLineStyle='\n'+"-".repeat(150)+"\n"
console.log(newLineStyle);


const newPath="/newFolder/pathFolder/pagla.pdf"

console.log("analyzing path: ",newPath,"\n");

console.log("Dir Name: ",path.dirname(newPath));
console.log("base name: ",path.basename(newPath));
console.log("file extention: ",path.extname(newPath));
console.log("file name: ",path.basename(newPath,path.extname(newPath)));


console.log(newLineStyle);

const parsed=path.parse(newPath)
console.log("parsed Path: ",parsed);

console.log("\n"+"-".repeat(150)+"\n");

console.log("formated path: ",path.format(parsed));

