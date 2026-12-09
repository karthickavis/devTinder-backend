const express=require("express")
const bcrypt=require("bcrypt")
const jwt=require("jsonwebtoken")
const User=require("../models/user")
const {validateLoginData,validateSignupData}=require("../utilis/validation")

const authRouter=express.Router()

authRouter.post("/signup",async(req,res)=>{  
    try{
        validateSignupData(req)
        const {firstName,lastName,emailId,password}=req.body
        const passwordhash=await bcrypt.hash(password,10)
        const obj=new User({
            firstName,
            lastName,
            emailId,
            password:passwordhash
        })
      await obj.save()
      res.send("user created sucessfully")
    } catch (err) {
         res.status(400).send("Error :"+ err.message)
    }

})

authRouter.post("/login",async(req,res)=>{
    try{
        validateLoginData(req)
        const {emailId,password}=req.body

        const user=await User.findOne({emailId:emailId})

        if(!user){
            throw new Error("invalid credentials")
        }
        const isvalidpassword=await bcrypt.compare(password,user.password)
        if(isvalidpassword){
            const token=await jwt.sign({_id:user._id},"devTinder@123",{expiresIn:"8h"})
            res.cookie("token",token,{expires:new Date(Date.now() + 8 * 60 * 60 *1000)})
            res.status(200).json({message:"login successfull",data:user})
        }else{
            throw new Error("invalid credentials")
        }

    }catch(err){
        res.status(400).send("something went wrong " + err.message)
    }
})

authRouter.post("/logout",(req,res)=>{
    res.cookie("token",null,{
        expires:new Date(Date.now())
    });
    res.status(200).send("logout successfully")
})

module.exports=authRouter