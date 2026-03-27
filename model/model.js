const mongoose =require("mongoose")
const userschema = new mongoose.Schema({
  name:{
    type: String,
    required: true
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
    type:String
  }

});
module.exports = mongoose.model("User", userschema);