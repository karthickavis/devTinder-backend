const express=require("express")
const connectDB=require("./config/db")
const app=express()
const cookieParser=require("cookie-parser")
const authRouter=require("./routes/auth")
const profileRouter=require("./routes/profile")
const requestsRouter=require("./routes/requests")
const userRouter=require("./routes/user")
const cors=require("cors")
app.use(express.json())
app.use(cookieParser())
app.use(cors({
    origin:"http://localhost:5173",
    credentials:true
}))

app.use("/",authRouter)
app.use("/",profileRouter)
app.use("/",requestsRouter)
app.use("/",userRouter)




connectDB()
.then(()=>{
    console.log("db connected successful")
    app.listen(5000,()=>{
        console.log("server connected successful")
    })
}).catch((err)=>{
    console.log("db not connected")
})




