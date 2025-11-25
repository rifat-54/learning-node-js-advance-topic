const fs=require("fs")
const path=require("path")

// console.log(__dirname);
const sourceDir=path.join(__dirname,"output","messy-files")
const organizedDir=path.join(__dirname,"output","Organized")

console.log(sourceDir);
console.log(organizedDir);


const categories = {
  images: [".jpg", ".jpeg", ".png", ".gif", ".bmp", ".svg"],
  documents: [".pdf", ".doc", ".docx", ".txt", ".rtf"],
  videos: [".mp4", ".avi", ".mkv", ".mov", ".wmv"],
  audio: [".mp3", ".wav", ".flac", ".aac", ".ogg"],
  code: [".js", ".py", ".java", ".cpp", ".html", ".css"],
  archives: [".zip", ".rar", ".tar", ".gz", ".7z"],
  spreadsheets: [".xls", ".xlsx", ".csv"],
  others: [],
};
const testFiles = [
  "vacation.jpg",
  "report.pdf",
  "presentation.pptx",
  "music.mp3",
  "video.mp4",
  "script.js",
  "data.csv",
  "archive.zip",
  "photo.png",
  "notes.txt",
  "app.py",
  "movie.avi",
  "song.wav",
  "backup.tar.gz",
  "random.xyz",
  "nodejs.zip",
];


function initializeDirectories(){
    if(!fs.existsSync(sourceDir)){
       fs.mkdirSync(sourceDir,{recursive:true})
    }
    testFiles.forEach((file)=>{
        fs.writeFileSync(path.join(sourceDir,file),`content of : ${file}`)
    })
}

initializeDirectories()

console.log("messy directories and file are creted");


if(!fs.existsSync(organizedDir)){
    fs.mkdirSync(organizedDir,{recursive:true})
}

 Object.keys(categories).forEach((folderName)=>{
    const categoryPath=path.join(organizedDir,folderName)
    if(!fs.existsSync(categoryPath)){
        fs.mkdirSync(categoryPath,{recursive:true})
    }
 })


 console.log("Organized folder created");

 const newLineStyle="\n"+"_".repeat(150)+"\n";

 console.log(newLineStyle);


function getCategory(file){
  const ext=path.extname(file).toLowerCase()
  const folder=Object.entries(categories)
  for([key,value] of folder){
    if(value.includes(ext)){
      return key;
    }
  }
  return "others";
}

// console.log(getCategory("file.svgf"));

function organizedFile(){
  const files=fs.readdirSync(sourceDir)
  console.log(newLineStyle);
  console.log(files);
  files.forEach((file)=>{
    const categoryFolder=getCategory(file)
    console.log(file," -> ",categoryFolder);

    const sourcePath=path.join(sourceDir,file)
    const desPath=path.join(organizedDir,categoryFolder,file)
    // fs.writeFileSync(desPath,`content of : ${file}`)

    //! copy from source Path to destination Path

    fs.copyFileSync(sourcePath,desPath)
  })
}

organizedFile()

