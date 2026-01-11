
const mongoose=require("mongoose");
function connect(){
    mongoose.connect(process.env.MONGODB)
    .then(()=>{
        console.log("connected");

    })
}
module.exports=connect
