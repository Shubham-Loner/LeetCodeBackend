const User = require("../config/schemeUser");
const validate = require("../utils/validator");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { redisClient } = require("../config/redis");


const register = async (req, res) => {
  try {
    const { firstName, emailId, password } = req.body;

    // Check required fields
    if (!firstName || !emailId || !password) {
      return res.status(400).json({ error: "something is missing" });
    }

    // Validate input
    validate(req.body);

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Save user
    const user1 = await User.create({
      ...req.body,
      password: hashedPassword,
    });

    // Generate token
    const token = jwt.sign(
      { id: user1._id, emailId: user1.emailId },
      process.env.JWT_SECRET_KEY,
      { expiresIn: "1h" }
    );

    // Set cookie
    res.cookie("token", token, {
      httpOnly: true,
      maxAge: 60 * 60 * 1000,
    });

   
    res.status(201).json({
      message: "User registered successfully",
      user: {
        id: user1._id,
        email: user1.emailId,
        name: user1.firstName,
      },
    });
  } catch (error) {
    console.error("Register error:", error.message);
    res.status(400).json({ error: "something went wrong" });
  }
};

// Login
const login = async (req, res) => {
  try {
    const { emailId, password } = req.body;

    if (!emailId || !password) {
      throw new Error("Invalid credentials");
    }

    // Find user
    const user1 = await User.findOne({ emailId });
    if (!user1) {
      throw new Error("User not found");
    }

    // Compare password
    const match = await bcrypt.compare(password, user1.password);
    if (!match) {
      throw new Error("Invalid credentials");
    }

    // Generate token
    const token = jwt.sign({ emailId }, process.env.JWT_SECRET_KEY, {
      expiresIn: 60 * 60,
    });

    res.cookie("token", token, { maxAge: 60 * 60 * 1000 });
    res.status(200).send("Logged in successfully");
  } catch (error) {
    console.error(error);
    res.status(401).send("Error: " + error.message);
  }
};





const logout= async(req,res)=>{
    
    try{
    const {token} = req.cookies;
    const payload = jwt.decode(token);
      redisClient.set(`token: ${token}`, "blocked" );
      redisClient.expireAt(`token: ${token}`, payload.exp);
    console.log(payload);
        res.cookie("token" , null , {expires:Date(Date.now())});
        res.send("logged out successfully");
    }
    catch(Error){
        res.status(401).send("error:- "+ Error);
    }
}

const adminRegister = async(req , res)=>{

    try {
    const { firstName, emailId, password ,_id } = req.body;

    // Check required fields
    if (!firstName || !emailId || !password ||!_id) {
      return res.status(400).json({ error: "something is missing" });
    }

    // Validate input
    validate(req.body);

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Save user
    const user1 = await User.create({
      ...req.body,
      password: hashedPassword,
    });

    // Generate token
    const token = jwt.sign(
      { id: user1._id, emailId: user1.emailId },
      process.env.JWT_SECRET_KEY,
      { expiresIn: "1h" }
    );

    // Set cookie
    res.cookie("token", token, {
      httpOnly: true,
      maxAge: 60 * 60 * 1000,
    });

   
    res.status(201).json({
      message: "User registered successfully",
      user: {
        id: user1._id,
        email: user1.emailId,
        name: user1.firstName,
      },
    });
  } catch (error) {
    console.error("Register error:", error.message);
    res.status(400).json({ error: "something went wrong" });
  }

} 




module.exports = { register, login , logout , adminRegister};
