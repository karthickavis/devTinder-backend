const express=require("express");
const { userAuth } = require("../middlewares/auth");
const ConnectionRequestModel = require("../models/connectionRequests");

const userRouter=express.Router()

const populateData=["firstName","lastName","age","gender","photoUrl","about","skills"]

userRouter.get("/user/request/pending",userAuth,async(req,res)=>{
    try{
     
        const loggedInUser=req.user;

        const data=await ConnectionRequestModel.find({
            toUserId:loggedInUser._id,
            status:"interested"
        }).populate("fromUserId",populateData)

        console.log(data)
        res.status(200).json({message:"fetch request successfull",data})

    }catch(err){
        res.status(400).json({message:err.message})
    }
})

userRouter.get("/user/connection",userAuth,async(req,res)=>{
    try{
        const loggedInUser=req.user;
        
        const connection=await ConnectionRequestModel.find({
            $or:[
                {fromUserId:loggedInUser._id,status:"accepted"},
                {toUserId:loggedInUser._id,status:"accepted"}
            ]
        }).populate("fromUserId",populateData).populate("toUserId",populateData)
         const data=connection.map((item)=>{
            if(item.fromUserId._id.toString()===loggedInUser._id.toString()){
               return item.toUserId
            }
            return item.fromUserId
        })
        res.json({data})
        
    }catch(err){
        res.status(400).json({message:err.message})
    }
})

module.exports=userRouter;