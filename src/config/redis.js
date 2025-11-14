const { createClient } = require('redis');
require("dotenv").config();  // make sure env vars load

const redisClient = createClient({
    username: 'default',
    password: process.env.REDIS_PASS,
    socket: {
        host: 'redis-18313.c212.ap-south-1-1.ec2.redns.redis-cloud.com',
        port: 18313
    }
});

redisClient.on("error", (err) => {
    console.error("❌ Redis Client Error:", err);
});

const redisConnection = async () => {
    if (!redisClient.isOpen) {
        await redisClient.connect();
        console.log("✅ Redis connected successfully");
    }
};

module.exports = { redisClient, redisConnection };

