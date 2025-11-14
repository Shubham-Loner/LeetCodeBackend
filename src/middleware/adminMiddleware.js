const jwt = require("jsonwebtoken");
const {redisClient} = require("../config/redis");

 const adminMiddleware = async (req , res , next)=>{
    const {token} = req.cookies;
    if(!token){
        throw new Error("token not exist");
    }
    const payload = jwt.verify(token , process.env.JWT_SECRET_KEY);
    if(!payload._id)
        throw new Error("not present user by this id");

    const result = await user.findbyId(_id);
    if(!result){
        throw new Error("admin not exist");
    }

    const isBlocked = await redisClient.exists(`token:${token}`);
    if(isBlocked){
        throw new Error("blocked admin");
    }
    if(payload.role!='admin')
        throw new Error("user is not allowed to enter ");
    res.result = result;
    next();
 }
 module.exports = adminMiddleware;