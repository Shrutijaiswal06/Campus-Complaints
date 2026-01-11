//api kon-kon se hain
const {registerController, loginController,getCurrentUser}=require("../controllers/auth.controller")
const authMiddleware=require("../middlewares/auth.middleware")
const express=require('express')
const router=express.Router()


router.post("/register",registerController)
router.post("/login",loginController)
router.get("/me", authMiddleware, getCurrentUser);

module.exports=router;