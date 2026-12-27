const express = require("express");
const app = express();
const user = require("./routes/user.js")
const post = require("./routes/post.js");
const cookieParser = require("cookie-parser");
const session = require("express-session");
const flast = require("connect-flash");

const path = require("path");

app.set("view engine" , "ejs");
app.set("views" , path.join(__dirname , "views"));

//these above and below line is used to parse cookie

// app.use(cookieParser("secretcode"));

//COOKIE


// app.get("/getsignedcookie" , (req,res)=>{
//     res.cookie("made-In" , "india" , {signed : true});
//     res.send("cookie send successful")
// })//this is how we send signed cookie --means then cookie which is not tempered by anyone

//for verify and printing signed cookie then we have to use req.signedcookie
// app.get("/verify" , (req,res)=>{
//     console.log(req.signedCookies);
//     res.send("verified");
// })//this is how we verify signed cookies

// app.get("/getcookies" , (req,res)=>{
//     res.cookie("greet" , "hello");
//     res.cookie("greetii" , "helloooo");
//     res.send("send some cookies")
// })

// app.get("/greet" , (req,res)=>{
//     let{name = "anonomous"} = req.cookies;//when we call req.cookies then we finding info 
//     res.send(`hi ${name}`);
// })


// app.get("/", (req, res) => {
//     console.dir(req.cookies);
//     res.send("hi i am root");
// });

// app.use("/users" , user)

// app.use("/post", post);

// 

//EXPRESS-SESSION

const sessionOption  = {
    secret : "mysupersecretsessionstring" , 
    resave:true , 
    saveUninitialized:true
}

app.use(session(sessionOption));
//req.session.name == is basically storring info and we are using in another route

app.use(flash());//this basicall

app.get("/register" , (req,res)=>{
    let {name = "amam"} = req.query;
    req.session.name = name;
   // res.send(name);
   req.flash("success" , "uses register successfull")
   res.redirect("/hell0");
})

//req.session --is basically a session which store information and we use that info in another route

app.get("/hello" , (req,res)=>{//in this route we are using
    //here we use stored info(req.session.name)
 //   res.send(`hello , ${req.session.name} `);
    

 res.locals.messages = req.flash("success");
 res.render("page.ejs" , {name: req.session.name});
})



// app.get("/test" , (req,res)=>{
//     res.send("test successful")
// })

// app.get("/testcount" , (req,res)=>{
//     if(req.session.count){
//         req.session.count++;
//     }else{
//         req.session.count = 1;
//     }
//     res.send(`you sent a request ${req.session.count} times`)
// })


app.listen(3000, () => {
    console.log("listening to port 3000");
});