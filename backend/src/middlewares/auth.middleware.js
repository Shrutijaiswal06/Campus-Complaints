const userModel=require("../models/user.model")
const jwt=require("jsonwebtoken")


//middleware banaya hai to check whether user is authentic or not ...
//...jo ki had user ke request me hamne karna padega
async function authMiddleware(req,res,next){
    const token=req.cookies.token

    if(!token){
        return res.status(401).json({
           message:"Unauthorized access,please login first" 
        })
    }
    try{
        const decode=jwt.verify(token,process.env.JWT_SECRET)
        const user=await userModel.findOne({
            _id:decode.id
        })
        req.user=user //Middleware usually attaches data to the req object,
        //  not the res object. req.user will be accessible in the route handler.

        next();//continue to next middleware or route
    }catch(err){
       return res.status(401).json({
        message:"Invalid token,please login again"
       })
    }
    
}
module.exports=authMiddleware