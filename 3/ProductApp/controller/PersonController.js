const person = require("../models/Person");
const session = require("express-session");
const bcrypt = require("bcrypt")

exports.register = async (req, res) => {
    try {
        const { name, email, password } = req.body
        const hashed = await bcrypt.hash(password, 10);
        const find = await person.findOne({ email })

        if (find) {
            return res.status(400).send("email is all ready avaliablem")
        }

        const register = await person.create({ name, email, password: hashed });
        if (!register) {
            return res.status(401).send("unable to register")
        }

        return res.redirect("/login");
    } catch (err) {
        console.log("server error", err);
    }
}



exports.login = async (req, res) => {
    try {
        const {  email, password } = req.body
        const user = await person.findOne({ email })

        if (!user) {
            return res.status(400).send("email is not invalide email")
        }

       const ismatch = await bcrypt.compare(password, user.password);
       if(!ismatch){
        return res.status(401).send("invalid email password")
       }

       req.session.person = {id: user._id, name: user.name, email: user.email};
       res.redirect("/dashboard");
    } catch (err) {
        console.log("server error", err);
    }
}


exports.logout = (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      return res.status(500).json({ message: "Could not logout" });
    }

    res.clearCookie("connect.sid");
    res.json({ message: "Logged out successfully" });
  });
};
