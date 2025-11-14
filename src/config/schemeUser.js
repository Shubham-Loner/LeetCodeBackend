const  mongoose = require("mongoose");
const {Schema} = mongoose;
const userSchema = new Schema({
    firstName :{
        type : String,
        required:true,
        minlength : 2,
        maxlength : 20,
    },
    lastName:{
        type:String,
        required:true,
        minlength:2,
        maxlength:20,
    },
    emailId: {
        type:String,
        required:true,
        unique:true,
        trim:true,
        immutable:true,
        lowercase:true,
        match : /@gmail\.com$/,
    },
    age:{
        type:Number,
        min:6,
        max:80,
    },
    role:{
        type:String,
        enum:["user", "admin"],
        default:"user",
    },
    problemSolved :{
        type:[String],
    },
    password:{
        type:String,
        required:true,
    }

} , {timestamps:true});

const user = mongoose.model("user" , userSchema);
module.exports = user;