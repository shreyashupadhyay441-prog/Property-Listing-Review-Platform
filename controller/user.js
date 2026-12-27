const User = require("../models/user");

module.exports.rendersignupform =  (req, res) => {
    res.render("Users/signup.ejs");
}


module.exports.signup = async (req, res, next) => {
    try {
        // Get data from the signup form
        let { username, email, password } = req.body;

        // Create a new user object
        const newUser = new User({
            email,
            username,
        });

       
        const registeredUser = await User.register(newUser, password);

        console.log(registeredUser); // User is registered in the database

       
        req.login(registeredUser, (err) => {
            if (err) {
                return next(err);
            }

            req.flash("success", "Welcome to WanderLust");
            res.redirect("/listings");
        });

    } catch (e) {
        // If signup fails (e.g., username already exists)
        req.flash("error", e.message);
        res.redirect("/signup");
    }
};




module.exports.renderLoginForm = (req,res)=>{
    res.render("Users/login.ejs");
}



module.exports.Login =  async (req,res)=>{
        req.flash("success" , "Welcome to WanderLust ");
        //res.redirect("/listings")
       // res.redirect(req.session.redirectUrl);
        //after login the passport delete the redirectUtl or reset--
        //so we can save to locals variable --so passport cannot delete

        //the we redirect in locals


       let redirectU = res.locals.redirectUrl || "/listings";
        res.redirect(redirectU);

}





module.exports.Logout =  (req,res,next)=>{
    req.logout((err) => {
        if(err){
            next(err);
        }
        req.flash("success" , "you are logged out");
        res.redirect("/listings")
    })
}