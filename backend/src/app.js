const express=require("express")
const authRoutes=require("./routes/auth.routes")
const complaintsRoutes=require("./routes/complaints.routes")
const feedbackRoutes=require("./routes/feedback.routes")
const cookieParser=require("cookie-parser")
const cors = require("cors");


const app=express();

app.use(cors({ origin: "http://localhost:5173", credentials: true }));

app.use(express.json())
app.use(cookieParser())

app.use("/api/auth",authRoutes);
app.use("/api/complaints",complaintsRoutes);
app.use("/api/feedback", feedbackRoutes);



module.exports=app;