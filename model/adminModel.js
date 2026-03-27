const mongoose=require("mongoose")
const adminSchema =new mongoose.Schema({
    name:{
        type:String,
        require:true
    },
  email:{
    type: String,
    required: false
  },
  PhoneNo:{
    type:Number,
    required:true
  },
  password:{
    type: String,
    required: true
  },
  otp:{
    type : String
  },
  phone: {
  type: String
},
token:{
  type:String
},
  role:{
    type:String,
    default:"admin"
  }


})
module.exports=mongoose.model("admin",adminSchema); 