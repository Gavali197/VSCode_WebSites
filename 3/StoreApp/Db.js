const mongoose = require("mongoose");

const dbConnect = async()=>{
    try{
        const connect = await mongoose.connect("mongodb://localhost:27017/ICT3A");
        if(!connect){
            console.log("fail to connection")
            process.exit(1);
        }

        console.log("connection success")
    }catch(err){
        console.log("server error", err);
    }
}

module.exports = dbConnect;