const mongoose  = require("mongoose");

const personSchema = new mongoose.Schema({
    name : { type : String},
    email : { type : String },
    password : {type : String}
})

module.exports = mongoose.model("PersonTable", personSchema);