const { config } = require("dotenv")
const Module = require("module")
const { version } = require("os")

require("dotenv").config()

const configg={
    app:{
        name:process.env.APP_NAME || "Defallt APP",
        version:process.env.APP_VERSION || "1.0.0",
        port:process.env.PORT || 8080,
        env:process.env.NODE_ENV
    }
}

console.log(configg.app);

Module.exports=configg