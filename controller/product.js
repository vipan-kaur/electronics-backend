const Product=require("../model/productmodel")

const createProduct=async(req,res)=>{
  try{
    const{title,description,category,price,rating}=req.body;
    const newProduct =new Product({title,description,category,price,rating,image:req.file.filename})
   await newProduct.save()
   return res.status(200).json({message:"product created"})
  }catch(error){
    
  res.status(500).json({message:error.message})}
}
 
const updateProduct=async(req,res)=>{
  const {id}=req.params;
  const updatedProduct=await Product.findByIdAndUpdate(
    id,
    req.body,
    {new:true}
  )
if(!updatedProduct){
 return res.status(400).json({message:"product not found"})
}
return res.status(201).json({message:"product updated",updatedProduct})
}

const updateimage=async(req,res)=>{
  try{
    const id=req.params.id
    if(!req.file){
      return res.status(400).json({message:"No file uploaded"})
    }
    const user=await Product.findByIdAndUpdate(
      id,
      {image: req.file.filename},
      {new: true}
    )
    if(!user){
      return res.status(404).json({message:"not found"})
    }
    res.status(201).json({message:"updated",user})
  }catch(error){
    res.status(500).json({message:error.message})
  }
}



const getallProducts =async(req,res)=>{
  const AllProduct=await Product.find()
  if(!AllProduct){
    res.status(404).json({message:"Not Found"})
  }
  res.status(201).json({message:"Data fetched Successfully",AllProduct})

}

const getproduct=async(req,res)=>{
  const {id}=req.params;
  const product=await Product.findById(id)
  if(!product){
    return res.status(404).json({message:"not found"})
  }
   res.status(201).json({message:"product fetched Successfully by id",product})
}

module.exports={createProduct,updateProduct,getallProducts,updateimage,getproduct}