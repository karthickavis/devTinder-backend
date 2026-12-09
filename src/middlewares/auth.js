const jwt=require("jsonwebtoken")
const User=require("../models/user")

const userAuth=async(req,res,next)=>{
    try{
        const token=req.cookies.token;

        if(!token){
            return res.status(401).send("please login")
        }
    
        const decodedData=await jwt.verify(token,"devTinder@123")

        const {_id}=decodedData;

        const user=await User.findById(_id)
        if(!user){
            throw new Error ("user not found")
        }
        req.user=user;
        next()
    }catch(err){
        res.status(400).send("error :" + err.message)
    }

}

module.exports={
    userAuth
}