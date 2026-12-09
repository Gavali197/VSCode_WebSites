const express = require("express")
const router = express.Router();

const { register, login, productAdd, productGet, logout } = require("../Controller/StudentController")

router.get("/register", (req, res)=> res.render("register"))
router.post("/register", register);
router.get("/login", (req, res)=> res.render("login"))
router.post("/login", login)

router.post("/api/product", productAdd)
router.get("/api/product", productGet)
router.get("/logout", logout)

router.get("/dashboard", (req, res)=>{

    if(!req.session.student){
        res.render("/login")
    }
    res.render("dashboard", {
        student : req.session.student
    })
})

module.exports = router