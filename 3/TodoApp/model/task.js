const mongoose = require("mongoose")

const taskSchema = new mongoose.Schema({
    task:{
        type: String
    },
    date:{
        type: Date
    },
    status:{
        type: String,
        enum : ['pending', 'progress', 'done'],
        default : 'pending' 
    }
})

module.exports = new mongoose.model("todoTaskTable", taskSchema);