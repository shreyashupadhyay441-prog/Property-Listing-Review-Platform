

if (process.env.NODE_ENV !== "production") require("dotenv").config();

const mongoUrl = process.env.MONGO_URL;
const secret = process.env.SESSION_SECRET;const express = require("express");
const app = express();
const mongoose = require("mongoose");


const path = require("path");
const ejsMate = require("ejs-mate");

const wrapAsync = require("./utils/wrapAsync.js");

const ExpressError = require("./utils/ExpressError.js");

const {listingSchema , reviewSchema} = require("./schema.js");
const Review = require("./models/review.js");

const listing = require("./routes/listing.js");
const reviews = require("./routes/review.js");
const userRoute = require("./routes/user.js");

//passport password
const passport = require("passport");
const LocalStrategy = require("passport-local");
const User = require("./models/user.js");


const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";
main().
then(()=>{
    console.log("connected to DB")
}).catch((err)=>{
    console.log(err);
})

async function main() {
  await mongoose.connect(MONGO_URL);

}

const session = require("express-session");
const flash = require("connect-flash");



//Express-session
const sessionOptions = {
secret: secret || "local-dev-only",
    secret : "mysupersecretcode",
    resave : false,
    saveUninitialized : true,
    //we can set expiry date --
    cookie :{
        expires : Date.now() + 7 *24*60*60*1000,
        maxAge : 7 *24*60*60*1000,
        httpOnly : true,
    }
}
app.get("/" , (req,res)=>{
    res.send("hi welcome to server")
})

app.use(session(sessionOptions));
app.use(flash());

//passport
app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(User.authenticate()));
//authenticate means --login and signup

passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

app.use((req,res,next)=>{
    res.locals.success = req.flash("success");
    res.locals.error = req.flash("error");
    res.locals.currUser = req.user;
    //it shore the value of current user
    next();
})


//Demo user
// app.get("/demo" , async(req,res)=>{
//     let fakeUser = new User({
//         email : "student.gmail.com",
//         username : "student-delta"
//     })

//     const registerUser = await User.register(fakeUser , "helloworld");
//     res.send(registerUser);
// })

app.set("view engine" , "ejs");
app.set("views" , path.join(__dirname , "views"));

app.use(express.urlencoded({extended : true}));
const methodOverride = require("method-override");
app.use(methodOverride("_method"));

app.use(express.static(path.join(__dirname, "public")));
app.engine("ejs" , ejsMate);
//app.use(express.static(path.join(__dirname, "public")));




// //validation for schema -when error comes from server side mesans something is missing then 
// const validationeError = (req,res,next)=>{
    
//     let {error} = listingSchema.validate(req.body);
// //   console.log(error)
//     let errMsg = error.details.map((el) => el.message).join(",");
//     if (error) {
//         throw new ExpressError(400, errMsg);
//     }else{
//         next();
//     }

// }

// //review Schema --servier side validation
// const validateReview = (req, res, next) => {
//     let { error } = reviewSchema.validate(req.body);

//     if (error) {
//         let errMsg = error.details.map((el) => el.message).join(",");
//         throw new ExpressError(400, errMsg);
//     }

//     next();
// };


//wrapAsync -- remove the try and catch 
//TRY AND CATCH
//Create route
// here async because we are making changes in database
// app.post("/listings" , async (req,res , next)=>{
//     try{
//          // let{title , description , image , price , country , location} = req.body
//     //another way
//     const newListing = new Listing(req.body.listing)//this is how we create new listing--create and then save
//     await newListing.save();
//     res.redirect("/listings")
//     }
//    catch(err){
//     next(err);
//    }
// }));

//WITH WRAPaSYNC

// app.post("/listings" , wrapAsync(async (req,res , next)=>{
//    //this is for schema validation err if listing.title.descript is not written then it provide errro 

//      if(!req.body.listing){
//         throw new ExpressError(400 , "send the valid for Listing")
//      }
//     const newListing = new Listing(req.body.listing)//this is how we create new listing--create and then save
//    

//we can maintain server error in this way also but this is large way so joi is used

//      if(!newListing.title){
//      throw new ExpressError(400 , "send the valid for Listing")
//    }
//    if(!newListing.price){
//      throw new ExpressError(400 , "send the valid for Listing")
//    }
//    if(!newListing.locatin){
//      throw new ExpressError(400 , "send the valid for Listing")
//    }
//    if(!newListing.title){
//      throw new ExpressError(400 , "send the valid for Listing")
//    }

//     await newListing.save();
//     res.redirect("/listings")
  
// }));

//for server side schema validation means forget to write the schema like listing.title,price,desce
//listing.location ===then it show eror so ---JOI is used



app.use("/listings" , listing);

app.use("/listings/:id/reviews" , reviews)

app.use("/" , userRoute);
//this is how we save first document in Data base --and this is how we do this make data in dbthensave
// app.get("/testListing" , async (req,res)=>{
//     let sampleListing = new Listing({
//         title : "My new mansion",
//         description : "By the beach",
//         price : 1200,
//         location : "Calangute , Goa",
//         country : "india",
//     })
//     await sampleListing.save();
//     console.log(sampleListing);
//     res.send("added one");
// })



//when we send the response in wrong route --that route doesnt exist then
app.use((req, res, next) => {
    next(new ExpressError(404, "Page not found!"));
});
//whenevere u go in wrong route this page not found will show and 404
//but if any other error comes then by Custom error will come through below route


//coutom(OUR) error handler --whenver error come it have to go through withe default error 
app.use((err , req , res , next)=>{
    let{statusCode=500 , message="Something went wrong"} = err;
    res.status(statusCode).render("error.ejs" , {message})
//    res.status(statusCode).send(message);
})



//Above is the better version of error handler custom(our)

// app.use((err , req , res , next)=>{
//     res.send("something went wrong");
// })

app.listen(8080 , ()=>{
    console.log("server start in port 8080")
})
















