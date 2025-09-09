const User =require("../models/userModel.js");
const bcrypt = require("bcryptjs"); // To hash the password
//JWT token whenever the user login, on successfull login the token is given to the user
const jwt=require("jsonwebtoken");

const register= async (req,res) => {
    try{
        const {userName,password,role} = req.body;
        const hashedPassword=await bcrypt.hash(password,10);
        const newUser=new User({userName,password:hashedPassword,role});
        await newUser.save();
        res.status(201).json({message:`User Registered with ${userName}`});
    }
    catch(err){
        console.error("Registration error:", err); // << ADD THIS LINE
        res.status(500).json({message:`Something went wrong`});        
    }
}
const login = async (req,res) => {
    try{
        const {userName,password}=req.body;
        const user=await User.findOne({userName});
        if(!user){
            return res.status(404).json({message:`UserName with ${userName} not found`});
        }
        const isMatch=await bcrypt.compare(password, user.password);
        if(!isMatch){
            return res.status(400).json({message:`Invalid Credentials`});
        }
        //Generating the token to give the response back to the user
        const token=jwt.sign( 
            {id:user._id,role:user.role},
            process.env.JWT_SECRET,
            {expiresIn:"1h"}
        );
        res.status(200).json({token});

    }
     catch(err){
        res.status(500).json({message:`Something went wrong`});        
    }
}

module.exports={register,login};