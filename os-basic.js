const os=require("os")
// console.log(os);

console.log("system info");
console.log("-".repeat(100));

console.log("Platform: ",os.platform());
console.log("Architecture: ",os.arch());
console.log("OS type: ",os.type());
console.log("Os Realie: ",os.release());
console.log("HostName: ",os.hostname());
console.log("\n cpu info","-".repeat(50));
const cpus=os.cpus()
// console.log("cpu ->",cpus);
console.log("Cpu model: ",cpus[0].model);

console.log("Number of cores: ",cpus.length);
console.log("speed: ",cpus[0].speed);

console.log("\nmemory info ","-".repeat(50));
const totalmem=os.totalmem()
const freeMem=os.freemem()

console.log(`Total Memory ${(totalmem/1024/1024/1024).toFixed(2)} GB`);
console.log(`Free Memory ${(freeMem/1024/1024/1024).toFixed(2)} GB`);

console.log("\nuptime","-".repeat(50));

const uptime=os.uptime()
console.log(uptime);
const days=Math.floor(uptime/86400);
const hour=Math.floor(uptime%3600);
const minutes=Math.floor((uptime%3600)/60)

console.log(`${days} days ${hour} hour ${minutes} minutes`);


