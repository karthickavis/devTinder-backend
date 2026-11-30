const express=require("express")
const {userAuth}=require("../middlewares/auth")
const {validateEditData}=require("../utilis/validation")

const profileRouter=express.Router()

profileRouter.get("/profile/view",userAuth,async(req,res)=>{
    try{
     const user=req.user
       res.send(user)
    }catch(err){
        res.status(400).send("something went wrong " + err.message)
    }
})

profileRouter.patch("/profile/edit",userAuth,async(req,res)=>{
    try{
       if(!validateEditData(req)){
        throw new Error("invalid edit field")
       }
       const loggedInUser=req.user;
       console.log(loggedInUser)
       Object.keys(req.body).forEach((key)=>loggedInUser[key]=req.body[key])
        console.log(loggedInUser)
       await loggedInUser.save()
       res.status(200).json({message:"update successfull",data:loggedInUser})

    }catch(err){
        res.status(400).send("something went wrong" + err.message)
    }
})

module.exports=profileRouter