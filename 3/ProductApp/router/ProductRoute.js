const express = require("express");
const router = express.Router();
const session = require("express-session")

const { AddProduct, GetProduct } = require("../controller/ProductController");
const {login, register, logout} = require("../controller/PersonController")

function isLoggedIn(req, res, next) {
    if (req.session.person) {
        return next();
    }
    res.redirect("/login");
}


router.post("/api/product", AddProduct);
router.get("/api/product", GetProduct);

router.get("/register", (req, res)=> res.render("register"))
router.post("/register", register);


router.get("/login", (req, res)=> res.render("login"))
router.post("/login", login);

router.get("/dashboard", isLoggedIn, (req, res)=> res.render("dashboard", {
    person : req.session.person
}));

router.get("/logout", logout)

module.exports = router;

