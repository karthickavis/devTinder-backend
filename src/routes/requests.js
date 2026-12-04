const express=require("express")
const {userAuth}=require("../middlewares/auth")
const ConnectionRequestModel=require("../models/connectionRequests")

const User = require("../models/user")

const requestsRouter=express.Router()

requestsRouter.post("/request/send/:status/:userid",userAuth,async(req,res)=>{
    try{
        const fromUserId=req.user._id;
        const toUserId=req.params.userid;
        const status=req.params.status;

        const exitingConnectionRequest= await ConnectionRequestModel.findOne({
            $or:[
                {
                    fromUserId,
                    toUserId
                },
                {
                    fromUserId:toUserId,
                    toUserId:fromUserId
                }
            ]
        });
         const validStatus=["ignored","interested"];

         if(!validStatus.includes(status)){
            throw new Error("invalid status type")
         }

        if(exitingConnectionRequest){
            throw new Error("already connection exists")
        }
        const toUser=await User.findById(toUserId);
        if(!toUser){
            throw new Error("user not in the db")
        }

        const request=new ConnectionRequestModel({
            fromUserId,
            toUserId,
            status,
        })

        const data = await request.save();
        res.status(200).json({message:`${req.user.firstName} is ${status} the ${toUser.firstName}`,data})
      
       
    }catch(err){
          res.status(400).send("something went wrong " + err.message)
    }
})

requestsRouter.post("/request/review/:status/:requestId", userAuth, async (req, res) => {
    try {
        const loggedInUser = req.user;
        const { status, requestId } = req.params;

        const allowedStatus = ["accepted", "rejected"];

        if (!allowedStatus.includes(status)) {
            return res.status(400).json({
                message: "status type not valid"
            });
        }

        const connectionRequest = await ConnectionRequestModel.findOne({
            _id: requestId,
            toUserId: loggedInUser._id,
            status: "interested"
        });

        if (!connectionRequest) {
            return res.status(404).json({
                message: "connection request not found"
            });
        }

        connectionRequest.status = status;

        const data = await connectionRequest.save();

        res.status(200).json({
            message: `connection ${status} successful`,
            data
        });

    } catch (err) {
        res.status(500).send("Something went wrong: " + err.message);
    }
});
module.exports=requestsRouter