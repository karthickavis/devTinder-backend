const express=require("express");
const { userAuth } = require("../middlewares/auth");
const ConnectionRequestModel = require("../models/connectionRequests");
const User=require("../models/user")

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

userRouter.get("/user/feed",userAuth,async(req,res)=>{
    try{
      const loggedInUser=req.user;
      // 0 .user see all the profile excepst his .
      // 1. user cannot see who has send request to him.
      // 2. user cannot see who he is send request to others.
      //3. user cannot see who already in connection.

    let limit=(req.query.limit||10);
    let page=(req.query.page||1);
    limit=limit>20?20:limit;
    let skip=(page-1)*limit;

     const connectionRequest=await ConnectionRequestModel.find({
        $or:[{fromUserId:loggedInUser._id},{toUserId:loggedInUser._id}]
     }).select("fromUserId toUserId");

      const hideUserFromFeed=new Set();

      connectionRequest.forEach((item)=>{
        hideUserFromFeed.add(item.fromUserId.toString())
        hideUserFromFeed.add(item.toUserId.toString())
      });
    
      const user=await User.find({
        $and:[
            {_id:{$nin:Array.from(hideUserFromFeed)}},
            {_id:{$ne:loggedInUser._id}}
        ]
      }).select(populateData).skip(skip).limit(limit)


     res.status(200).json({data:user})


    }catch(err){
         res.status(400).json({message:err.message})
    }
})

module.exports=userRouter;