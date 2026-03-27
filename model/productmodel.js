const mongoose =require("mongoose")
const productschema = new mongoose.Schema({
  title:{
    type: String,
    required: true
  },
  description:{
    type: String,
    required: false
  },
  price:{
    type:Number,
    required:true
  },
  category:{
    type: String,
    required: false
  },
  image:{
    type : String
  },
  rating: {
  type: Number
}
  

});
module.exports = mongoose.model("Product", productschema);