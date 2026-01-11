require("dotenv").config()
// const punycode = require('punycode/'); // the npm package, not Node.js built-in

const app=require("./src/app")
const connectDB=require("./src/db/db")

connectDB();

app.listen(3000,()=>{
    console.log("server is running on port 3000")
})