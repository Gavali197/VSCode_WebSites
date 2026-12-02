const Product = require("../models/Product");
const producct = require("../models/Product");

exports.AddProduct = async(req, res)=>{
    try{
        const add = await Product.create(req.body);
        if(!add){
            return res.status(209).send("failed to add user")
        }
        return res.status(200).json({data : add});
    }catch(err){
        console.log("server error", err)
    }
}

exports.GetProduct = async(req, res)=>{
    try{
        const find = await Product.find();
        if(!find){
            return res.status(401).send("failed to add data")
        }
        return res.json({data : find})
    }catch(err){
        console.log("server error", err)
    }
}