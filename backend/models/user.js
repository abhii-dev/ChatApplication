const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
    {
    name:{
        type: String,
        required: [true, "Name is required"]
    },
    email:{
        type: String,
        required: [true, "Email is required"],
        lowercase: true,
        unique: true
    },
    password:{
        type: String,
        required: [true, "Password is required"],
        minlength: 6
    },
    profilePic:{ 
        type: String, 
        default: "" 
    }
},
{timpostamps: true}
);


module.exports = mongoose.model("User",userSchema);