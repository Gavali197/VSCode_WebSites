const mongoose = require("mongoose");

const dbConnect =async()=>{
    try{
        const connect = await mongoose.connect("mongodb://localhost:27017/ICT3A");
        if(!connect){
            console.log("connection failed")
        }
        console.log("connection successfully")
    }catch(err){
        console.log(err);
    }
}

module.exports = dbConnect;