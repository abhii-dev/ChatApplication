const express = require("express");
const router = express.Router();
const {protect} = require("../middlewares/authMiddleware.js")
const uploadPic = require("../controllers/updateController")



router.post("/updatepic",protect, updatePic);