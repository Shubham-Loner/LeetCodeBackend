const express = require("express");
const app = express();
require("dotenv").config();
const main = require("./config/db");
const cookieparser = require("cookie-parser");
const userAuth = require("./routes/userAuthentication");
const {redisClient , redisConnection} = require("../src/config/redis")
const middleware = require("./middleware/userMiddleware");
app.use(express.json());
app.use(cookieparser());
app.use("/user" , userAuth);


const Initialize = async ()=>{
    
    try{
        await redisConnection();
        console.log("Redis Connected");

        await main();
        console.log("MonogDB connected");

        app.listen(process.env.PORT , ()=>{
            console.log("Listening To Port Number" + process.env.PORT);
        } )
    }
    catch(error){
        console.log("Something Is Not Connnected" + error);
    }
}

Initialize();






































// main()
// .then(async ()=>{
//     app.listen(process.env.PORT , ()=>{
//     console.log("Server Listening" + process.env.PORT);
//     })
// })
// .catch((error)=>{
//     throw error;
// })

// const Initialize =  async()=>{
//     await Promise.all([main() , redisClient.connect()]);
//     console.log("DB CONNECTED");

//     app.listen(process.env.PORT , ()=>{
//     console.log("Server Listening" + process.env.PORT);
//     })
// }

// Initialize();
