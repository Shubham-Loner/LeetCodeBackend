const express = require("express");
const userAuth = express.Router();
const {register , login , logout} = require("../controllers/userAuthent");
// const redisClient = require("../config/redis");
const middleware = require("../middleware/userMiddleware");


userAuth.post("/register" , register)
userAuth.post("/login" , login)
userAuth.post("/logout" , middleware , logout);
// userAuth.post("getProfile" ,getProfile)

module.exports = userAuth;