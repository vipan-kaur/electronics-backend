require('dotenv').config()
const express=require("express")
const mongoose=require("mongoose")
const router=require("./routes/route")
const adminrouter=require("./routes/adminroute")
const swaggerdocs=require("./swagger")
const swaggerexpress=require("swagger-ui-express")
const cors=require("cors")
const PORT=process.env.PORT 
const app=express()
app.use(express.json())
app.use(cors({
  origin: "http://localhost:5173"
}));
mongoose.connect(process.env.Mongo_url)
.then(()=>{
    console.log("connected successfully")
})
.catch((err)=>{ console.log("DB connection error:", err) })

app.use("/uploads", express.static("uploads"));
app.use("/api",router)
app.use("/admin",adminrouter)
app.use("/api/docs",swaggerexpress.serve,swaggerexpress.setup(swaggerdocs))
app.listen(PORT,()=>{
    console.log("Port is running on",PORT)
 
})

