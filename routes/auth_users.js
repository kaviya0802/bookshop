const express = require("express");
const fs = require("fs");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const router = express.Router();

const usersFile = "./users.json";

// Register
router.post("/register", async (req,res)=>{
    let {username,password} = req.body;
    const users = JSON.parse(fs.readFileSync(usersFile));
    if(users.find(u=>u.username===username)) return res.status(400).json({msg:"User exists"});
    const hashed = await bcrypt.hash(password,10);
    users.push({username,password:hashed});
    fs.writeFileSync(usersFile,JSON.stringify(users));
    res.json({msg:"User registered"});
});

// Login
router.post("/login", async(req,res)=>{
    const {username,password} = req.body;
    const users = JSON.parse(fs.readFileSync(usersFile));
    const user = users.find(u=>u.username===username);
    if(!user) return res.status(400).json({msg:"User not found"});
    const match = await bcrypt.compare(password,user.password);
    if(!match) return res.status(400).json({msg:"Incorrect password"});
    const token = jwt.sign({username},"secretkey",{expiresIn:"1h"});
    res.json({token});
});

module.exports = router;
