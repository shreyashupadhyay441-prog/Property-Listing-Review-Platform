
const express = require("express");
const router = express.Router();
const User = require("../models/user.js");
const wrapAsync = require("../utils/wrapAsync.js");
const passport = require("passport");
const { saveRedirect } = require("../middleware.js");

const userController = require("../controller/user.js");

router.get("/signup", userController.rendersignupform)


router.post("/signup", wrapAsync(userController.signup)
)


router.get("/login" , wrapAsync(userController.renderLoginForm));



//passport.authenticate==this si basically middleware which check wherether the
// the  user who is exist or not ---


//main login is done by passport.authenticate

router.post("/login" ,
    saveRedirect,
     passport.authenticate("local" , {
    failureRedirect : "/login" , failureFlash : true,
        }),
    
        userController.Login
)

router.get("/logout" , userController.Logout)



module.exports = router;

