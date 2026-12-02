const person = require("../models/Person");
const product = require("../models/Product");
const bcrypt = require("bcrypt")
const session = require("express-session")
exports.addProduct = async (req, res) => {
    try {
        const add = await product.create(req.body);
        if (!add) {
            return res.status(209).send("failed to add")
        }
        return res.status(200).json({ data: add });
    } catch (err) {
        console.log(err)
    }
}

exports.addProduct = async (req, res) => {
    try {

        const find = await product.find();
        if (!find) {
            return res.status(209).send("failed to add")
        }
        return res.json({ data: find });
    } catch (err) {

    }
}

exports.register = async (req, res) => {
    try {
        const { name, email, password } = req.body;
        const isEmail = await person.findOne({ email })
        if (isEmail) {
            return res.status(400).send("email id is avaliable")
        }
        const hashed = await bcrypt.hash(password, 10);
        const post = await person.create({ name, email, password: hashed });

        if (!post) {
            return res.status(401).send("failed to post")
        }

        return res.redirect("/login");
    } catch (err) {
        console.log(err)
    }
}

exports.login = async(req, res) => {
    try{
        
    const {email, password } = req.body
     const user = await person.findOne({ email })
        if (!user) {
            return res.status(400).send("email id is not avaliable")
        }

        const ismatch = await bcrypt.compare(password, user.password);
        if(!ismatch){
            return res.status(401).send("invalide password")
        }
        req.session.person = {id: user._id, name: user.name, email: user.email};
        return res.redirect("/dashboard")
    }catch(err){
        console.log(err)
    }
}


exports.logout =(req, res)=>{
    req.session.destroy(()=>{
        res.clearCookie("connect.sid");
        res.redirect("/login")
    })
}