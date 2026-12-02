const express = require("express");
const app = express();
const session = require("express-session");
const dbConnect = require("./Db");
// const { route } = require("./router/ProductRoute");
const router = require("./router/ProductRoute");

dbConnect();

app.set("view engine", "ejs");
app.use(express.urlencoded({extended : true}));
app.use(express.json());
app.use(session({
    secret : "myKey",
    resave : false,
    saveUninitialized : true,
    cookie : {
        httpOnly: true,
      secure: false, // true when using HTTPS
      maxAge: 1000 * 60 * 1 // 1 hour
    }
}));


app.use("/", router)

app.listen(3001, ()=>{
    console.log("server running on 3001")
})
