const jwt = require("jsonwebtoken");

async function middleware(req , res, next){

    const {token} = req.cookies;
    if(!token){
        throw new Error("token not generated");
    }
    const payload =  jwt.verify(token , process.env.JWT_SECRET_KEY);
    const {_id} = payload;

    if(!_id){
        throw new Error("Id is missing");
    }
    const result = await user.findById(_id);
    
    if(!result){
        throw new Error("User Not Exist");
    }
}
 module.exports = middleware;