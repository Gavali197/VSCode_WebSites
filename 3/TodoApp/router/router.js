const express = require("express");
const router = express.Router();
const session = require("express-session")

const {login, register, logout} = require("../controller/userController");

router.get("/register", (req, res)=> res.render("register"))
router.post("/register", register);

router.get("/login", (req, res)=> res.render("login"))
router.post("/login", login);

router.get("/logout", logout);

router.get("/dashboard", (req, res)=>{
    if(!req.session.student){
        return res.redirect("/login")
    }

    res.render("dashboard", {
        student: req.session.student,
    })
})


module.exports = router;