const user = require("../model/user");
const bcrypt = require("bcrypt");

exports.register = async(req, res, next)=>{
    try{
        const {name, email, password} = req.body;
        const isExited = await user.findOne({email});

        if(isExited){
            return res.status(400).send("email is all ready exist")
        }

        const hashed = await bcrypt.hash(password, 10);

        const post = await user.create({name, email, password:hashed});
        if(!post){
            return res.status(400).send("failed to create data")
        }

        res.redirect("/login");
    }catch(err){
        console.log(err);
        // next(err)
    }
}

exports.login = async(req, res, next)=>{
    try{
        const {name, email, password} = req.body;
        const isExited = await user.findOne({email});
        
        if(!isExited){
            return res.status(400).send("invalid email")
        }
        
        const checkPass = await bcrypt.compare(password, isExited.password);
        if(!checkPass){
            return res.send("password is wrong")
        }
    req.session.student = {id:isExited.id, name:isExited.name, email:isExited.email};
       return res.redirect("/dashboard");
    }catch(err){
        next(err)
    }
}

exports.logout = async(req, res, next)=>{
    req.session.destroy((err)=> {
        if(err) return res.send("logout failed")

            res.clearCookie("connect.sid");
            res.redirect("/login")
        })
}