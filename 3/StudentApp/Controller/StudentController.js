const student = require("../Model/StudentModel")
const bcrypt = require("bcrypt")
const session = require("express-session")
const Product = require("../Model/Product")

exports.register = async (req, res) => {
    try {
        const { name, email, password } = req.body
        const isAvaliable = await student.findOne({ email })

        if (isAvaliable) {
           return res.status(400).send("email avliable")
        }

        const hashed = await bcrypt.hash(password, 10)

        const post = await student.create({ name, email, password: hashed })
        if (!post) {
            return res.status(209).send("failed to post");
        }
        // res.json(post)
      return res.redirect("/login");
    } catch (err) {
        console.error("error from post side", err)
    }
}


exports.login = async (req, res) => {

    const { email, password } = req.body

    const user = await student.findOne({ email })
    if (!user) {
        return res.status(404).send("email is not avaliable");
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
        return res.status(401).send("invalid password");
    }

    req.session.student = { id: user._id, name: user.name, email: user.email };
    res.redirect("/dashboard");

}

exports.logout =(req, res, next)=>{
    try{
        req.session.destroy((err)=>{
            if(err) return res.send("logout failed")

                res.clearCookie("connect.sid")
                res.redirect("/login")
        })
    }catch(err){
        next(err)
    }
}

exports.productAdd = async (req, res) => {
    try {
        const post = await Product.create(req.body)
        if (!post) {
            return res.status(209).json({
                message: "failed post",
            })
        }else{
           res.status(201).send({data : post}) 
        }

    } catch (err) {
        console.error("error from post side", err)
    }
}


// exports.productGet = async (req, res) => {
//     try {
//         const post = await Product.find()
//         if (!post) {
//             return res.status(209).json({
//                 message: "failed post"
//             })
//         }
//         res.json({post})
//     } catch (err) {
//         console.error("error from post side", err)
//     }
// }



exports.productGet = async (req, res) => {
    try {
        const products = await Product.find();
        res.json({ data: products });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};