const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const passportLocalMongoose = require("passport-local-mongoose");
//this already create username and password --so we donthave to wite inside userschame


const userSchema = new Schema({
    email : {
        type : String,
        required : true,
    }
})

userSchema.plugin(passportLocalMongoose);
//plugin used here becasue it automatically implement usename,password,hashing,salting

module.exports = mongoose.model("User", userSchema);