const mongoose=require("mongoose")
mongoose.connect("mongodb://localhost:27017/harzz")
const db=mongoose.connection
db.on("connected",(err)=>{
    if(err){
        console.log(err)
    }else{
        console.log("connected")
    }
})