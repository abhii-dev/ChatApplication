require("dotenv").config();
const express = require('express');
const connectDB = require("./config/db.js")
const cors = require("cors");
const authRoutes = require("./routes/authRoutes.js")


const app = express();
connectDB();
app.use(cors());
app.use(express.json());


app.get('/',(req,res)=>{
    res.send("Running");
})

app.use("/api/auth", authRoutes);


const PORT = process.env.PORT || 3000;
app.listen(PORT, ()=>{
    console.log(`Server is running on port ${PORT}`);
})









