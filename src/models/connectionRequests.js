const mongoose=require("mongoose");

const connectionRequestSchema=new mongoose.Schema({
    fromUserId:{
        type:mongoose.Schema.Types.ObjectId,
        required:true,
        ref:"User",
    },
    toUserId:{
        type:mongoose.Schema.Types.ObjectId,
        required:true,
        ref:"User",

    },
    status:{
        type:String,
        enum:{
            values:["ignored","interested","accepted","rejected"],
            message:"{values} is not valid type",
        }
    }
},{
    timestamps:true
})
connectionRequestSchema.index({fromUserId:1,toUserId:1})
connectionRequestSchema.pre("save",function(next){
    const connectionRequest=this;
    if(connectionRequest.fromUserId.equals(connectionRequest.toUserId)){
        throw new Error("cannot send connection request to urself")

    }
    next()
})

const ConnectionRequestModel=mongoose.model("connectionRequest",connectionRequestSchema);
module.exports=ConnectionRequestModel;