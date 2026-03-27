const express=require("express")
const Admin=require("../model/adminModel")
const nodemailer = require("nodemailer");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");


const generateOTp=()=>{
    let otp =Math.floor(Math.random()*4000)
    return otp
}

const transport=nodemailer.createTransport({
    host:"smtp@gmail.com",
    port:465,
    secure:true,
    auth:{
        user:"vihnikaur@gmail.com",
        pass:"xswm axlm qlkq spct" 
    }
})
const signup=async(req,res)=>{
     try{
      const{name,email,PhoneNo,password,role}=req.body;
      const adminexist= await Admin.findOne({email:email})
      if(adminexist){
        return res.status(400).json({message:"Email already registered"})
      }
      const hashpassword=await bcrypt.hash(password,10)
      const newadmin =new Admin({name,email,PhoneNo,password:hashpassword,role})
      await newadmin.save();
      res.status(201).json({message:"admin created successfully"})
      }   
      catch(err){
        res.status(500).json({message:err.message})
      }
}

const login=async(req,res)=>{
    try{
        const{email,password,role}=req.body;
        const admin = await Admin.findOne({email:email})
        if(!admin){
            return res.status(404).json({message:"admin not found"})
        }
       const comparepass=await bcrypt.compare(password ,admin.password)
       if(!comparepass){
        return res.status(400).json({message:"passsword incorrect"})
       }
      
       const otp=generateOTp()
       admin.otp= null
       await admin.save()

       const mailoption={
       from: "vihnikaur@gmail.com",
       to: admin.email,
       subject: " OTP Verification",
       text: `Hello ${admin.name} Your One-Time Password (OTP) for verification is: ${otp}`
       }
          await  transport.sendMail(mailoption)
    res.status(200).json({message:"Otp sent"})
      }catch(error){
      res.status(500).json({message:error.message})
             }
}

const verify = async (req, res) => {
  try {
    const { email, otp ,role} = req.body;

    const admin = await Admin.findOne({ email });
    if (!admin) {
      return res.status(404).json({ message: "admin not found" });
    }

    if (admin.otp === otp) {
      admin.otp = null;
      await admin.save();

     
      const token = jwt.sign(
        { id: admin._id, email: admin.email },
        process.env.JWT_SECRET,
        { expiresIn: "1d" }
      );            

      return res.status(201).json({
        message: "login successfully",
        token: token
      });
    } else {
      return res.status(400).json({ message: "incorrect OTP" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const update=async(req,res)=>{
    const {id}=req.params
   const admin=await  Admin.findByIdAndUpdate(id,
         req.body,
        {new:true})

        if(!admin){
            return res.status(404).json({message:"user not found"})       
         }
}

module.exports={signup,login,verify,update}