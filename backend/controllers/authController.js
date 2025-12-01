const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const User = require("../models/user.js")


const generateToken=(userid) =>{
    return jwt.sign(
    {
        id: userid
    },
    process.env.JWT_SECRET,
    {
        expiresIn: process.env.JWT_EXPIRES_IN || "7d"
    }
)
}

//Register User
const registerUser = async(req, res) =>{
    try{
        const {name, email, password} = req.body;

        if(!name || !email || !password){
            return res.status(400).json({
                message: "Please fill all the fields"
            });
        }

        const existingUser = await User.findOne({email});

        if(existingUser){
            return res.status(400).json({
                message: "User already exists with this Email!"
            })
        }


        const hashedPass = await bcrypt.hash(password, 10);

        const user = await User.create({
            name,
            email,
            password: hashedPass,
        });


        res.status(201).json({
            message: "User Registerd Successfully",
            user:{
                _id: user._id,
                name: user.name,
                email: user.email,
            }
        })


    }catch(error){
        console.log(error.message)
        res.status(500).json({
            message: "Server error"
        })

    }
}

//login USer
const loginUser = async(req, res) =>{
    try{
        const {email, password} = req.body;

    if(!email || !password) {
        return res.status(400).json({
            message: "Please fill all fields"
        })
    }
    const user = await User.findOne({ email })
    if(!user){
        return res.status(400).json({
            message: "User not found"
        })
    }

    const isMatch = await bcrypt.compare(password, user.password)
    if(!isMatch){
        return res.status(400).json({
            message: "Invalid Credentials"
        })
    }

    const token = generateToken(user._id);


    res.cookie("token", token,{
        httpOnly: true,
        secure: false,
        sameSite: 'lax',
        maxAge: 1 * 24 * 60 * 60 * 1000
    })

    res.status(201).json({
        message: "User logged In successfully",
        user:{
            id: user._id,
            name: user.name,
            email: user.email,
        },
        token,
    })

    }catch(error){
        console.log(error.message);
        res.status(500).json({ 
            message: "Server error", error: error.message 
        });
    }
}

const logoutUser = async(req, res) =>{
    res.cookie("token", "",{
        httpOnly: true,
        secure: false,
        sameSite: 'lax',
        expires: new Date(0),

    } )
    return res.status(200).json({ message: "Logged out successfully" });

}

module.exports = {registerUser, loginUser, logoutUser}