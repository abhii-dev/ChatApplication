require("dotenv").config();
const express = require('express');
const connectDB = require("./config/db.js")
const cors = require("cors");
const authRoutes = require("./routes/authRoutes.js")
const cookieParser = require("cookie-parser");


const app = express();
connectDB();
app.use(express.json());
app.use(express.urlencoded({extended: true}))
app.use(cookieParser());


app.use(
    cors({
        origin: process.env.FRONTEND_URI,
        credentials:true,
        methods:['GET', 'POST', 'PUT', 'DELETE'],
        allowedHeaders: ["Content-type", "Authorization"]

    })
)




app.get('/',(req,res)=>{
    res.send("Running");
})

app.use("/api/auth", authRoutes);


const PORT = process.env.PORT || 3000;
app.listen(PORT, ()=>{
    console.log(`Server is running on port ${PORT}`);
})









