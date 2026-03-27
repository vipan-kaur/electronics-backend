const User=require("../model/model")
const bcrypt=require("bcrypt")
const nodemailer=require("nodemailer")
const jwt=require("jsonwebtoken")
const generateOTp=()=>{
  let digit="0123456789";
  let OTP=""
  for(let i=0;i<4;i++){
    OTP+=digit[Math.floor(Math.random()*10)]
  }
  return OTP
}


const transport=nodemailer.createTransport({
  host:"smtp.gmail.com",
  port:465,
  secure:true,
  auth:{
    user:"vihnikaur@gmail.com",
    pass:"xswm axlm qlkq spct" 
  }


})



const signup =async(req,res)=>{
  try{
  const{name,email,PhoneNo,password}=req.body;
  const userexist= await User.findOne({email:email})
  if(userexist){
    return res.status(400).json({message:"Email already registered"})
  }
  const hashpassword=await bcrypt.hash(password,10)
  const newuser =new User({name,email,PhoneNo,password:hashpassword})
  await newuser.save();
  res.status(201).json({message:"User create successfully"})
  }   
  catch(err){
    res.status(500).json({message:err.message})
  }
}
// const login=async(req,res)=>{
//   const{name,email,PhoneNo,password}=req.body;
//   const user=await User.findOne({$or:[{email},{name},{PhoneNo}]});
//    if(!user){
//     return res.status(404).json({message:"user not found"})
//    }
//    const comparepass= await bcrypt.compare(password,user.password)
//    if(!comparepass){
//     return res.status(400).json({message:"password incorrect"})
//    }
//    return res.status(201).json({message:"login sucessfully "})
// }


// const login = async (req, res) => {
//   try {
//     const { email, name, PhoneNo, password } = req.body;

//     const a = [];

//     if (email) a.push({ email });
//     if (name) a.push({ name });
//     if (PhoneNo) a.push({ PhoneNo });

//     if (a.length === 0) {
//       return res.status(400).json({
//         message: "Provide email, name, or phone number"
//       });
//     }

//     const user = await User.findOne({ $or: a });

//     if (!user) {
//       return res.status(404).json({ message: "User not found" });
//     }

//     const comparepass = await bcrypt.compare(password, user.password);
//     if (!comparepass) {
//       return res.status(400).json({ message: "Password incorrect" });
//     }
//     // const token=jwt.sign({id:user._id,email:user.email},
//     //    process.env.JWT_SECRET,
//     //     { expiresIn: '1h' })
//     //     user.token=token
//         // await user.save()

//     return res.status(200).json({ message: "Login successfully" });
//   } catch (error) {
//     return res.status(500).json({ message: error.message });
//   }
// };



// const loginemail=async(req,res)=>{
//   const {email,password}=req.body
//   const user=await User.findOne({email})
//   if(!email){
//     return res.status(404).json({message:"user not found"})
//   } 
//   const comparepassword =await bcrypt.compare(password,user.password)
//   if(!comparepassword){
//     return res.status(400).json({message:"password incorrect "})
//   }
//   return res.status(201).json({message:"login successfully"})
// }

// const Loginusername=async(req,res)=>{
//   try{
//     const {name,password}=req.body;
//     const user=await User.findOne({name})
//     if(!user){
//       return res.status(404).json({message:"User not found"})
//     }
//     const comparepass=await bcrypt.compare(password,user.password)
//     if(!comparepass){
//       return res.status(400).json({message:"Password incorrect"})
//     }
//     res.status(201).json({message:"Login successfully"})
    
//      }
//      catch(error){
//     res.status(500).json({message:error.message})
//     }
// }

const Login=async(req,res)=>{
  try{
    const {email,password}=req.body;
    const user=await User.findOne({email})
    if(!user){
     return  res.status(404).json({message:"user not found"})
    }
    const comparepass=await bcrypt.compare(password,user.password)
    if (!comparepass) {
      return res.status(400).json({ message: "Password incorrect" });
    }
  
      const otp=generateOTp()
      user.otp=otp
      await user.save()

     const mailoption = {
  from: "vihnikaur@gmail.com",
  to: user.email,
  subject: " OTP Verification",
  text: `Hello ${user.name} Your One-Time Password (OTP) for verification is: ${otp}
`
}
     await transport.sendMail(mailoption)
res.status(200).json({message:"Otp sent"})
      }catch(error){
      res.status(500).json({message:error.message})
             }
}

// const verify=async(req,res)=>{
//   try{
//     const {email,otp}=req.body;
//     const user=await User.findOne({email})
//     if(!user){
//      return res.status(404).json({message:"user not found"})
//     }
//     if(user.otp===otp){
//       user.otp=null
//       await user.save()
//       return res.status(201).json({message:"login successfully"})
//     }
   
//     else{
//   res.status(400).json({message:"incoreect OTP"})
//     }
//   }
//   catch(error){
//     res.status(500).json({message:error.message})
//   }
// }



const verify = async (req, res) => {
  try {
    const { email, otp } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: "user not found" });
    }

    if (user.otp === otp) {
      user.otp = null;
      await user.save();

     
      const token = jwt.sign(
        { id: user._id, email: user.email },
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

const getbyid=async(req,res)=>{
  try{
const id=req.params.id
const user=await User.findById(id)
if(!user){
  res.status(404).json({message:"user not found"})
}
res.status(201).json({message:"Data fetched Successfully",user})
  }
  catch(error){
    res.status(500).json({message:error.message})
  }
}


const getall=async(req,res)=>{
  const user=await User.find()
  if(!user){
    res.status(404).json({message:"Not Found"})
  }
  res.status(201).json({message:"Data fetched Successfully",user})

}

const Delete=async(req,res)=>{
  const id=req.params.id
  const user=await User.findByIdAndDelete(id)
   if(!user){
    res.status(404).json({message:"Not Found"})
  }
  res.status(201).json({message:"User delete"})
}

const update=async(req,res)=>{
  try{
    const id = req.params.id;

    const user = await User.findByIdAndUpdate(
      id,
      req.body,
      { new: true }
    )
     if(!user){
    res.status(404).json({message:"Not Found"})
  }
    res.status(201).json({message:"User update",user})

  }
  catch(error){
    res.status(500).json({message:error.message})
  }
}



const searchh=async(req,res)=>{
  try{
   const {query} = req.query;

const user = await User.find({
  $or: [
    { name: { $regex: query, $options: "i" } },
    { email: { $regex: query, $options: "i" } }
  ]
});
 if(!user){
    res.status(404).json({message:"Not Found"})
  }
    res.status(201).json({message:"user created",user})
  }
   catch(error){
    res.status(500).json({message:error.message})
  }

}


module.exports={signup,Login,verify,getbyid,getall,Delete,update,searchh}
