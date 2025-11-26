
const crypto=require("crypto")

// console.log(crypto);

const password="password123"

const md5Has=crypto.createHash("md5").update(password).digest("hex")
const md5Has2=crypto.createHash("md5").update(password).digest("hex")
const sha256Hash=crypto.createHash("sha256").update(password).digest("hex")
const sha512Hash=crypto.createHash("sha512").update(password).digest("hex")


console.log("md5 Hash: ",md5Has);
console.log("md5 Hash 2: ",md5Has2);
console.log("sha256 Hash: ",sha256Hash);
console.log("sha512 Hash: ",sha512Hash);
