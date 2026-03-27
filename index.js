const express=require("express")
const app =express()
const path=require("path")
const {v4: uuidv4} =require("uuid")
const methodOverride =require("method-override")
const port =3108
app.set("view engine" ,"ejs")
app.set("views",path.join(__dirname ,"views"))
app.use(express.static(path.join(__dirname,"public")))
app.use(express.urlencoded({extended:true}))
app.use(express.json())
app.use(methodOverride('_method'))

let posts=[

    {
        id:uuidv4(),
        username:"vihni",
        content:"hello world"
    },
    
]
app.get("/posts",(req,res)=>{
   res.render("index.ejs",{posts});
})
app.get("/posts/new",(req,res)=>{
    res.render("new.ejs")
})
app.post("/posts",(req,res)=>{
   let{username,content}=req.body;
   let id =uuidv4()
   posts.push({username,content,id})
    res.redirect("/posts")
})
app.get("/posts/:id",(req,res)=>{
    const {id}=req.params
   let post =posts.find((post)=> id===post.id)
   res.render("show.ejs",{post})
  
})

app.patch("/posts/:id",(req,res)=>{
    const {id}=req.params;
    let newContent=req.body.content;
       let post =posts.find((post)=> id===post.id);
       post.content=newContent
    console.log(newContent)
res.redirect("/posts")
})
app.delete("/posts/:id",(req,res)=>{
    const {id}=req.params;
    posts =posts.filter((post)=> id!==post.id);
    res.redirect("/posts")
})
app.get("/posts/:id/edit",(req,res)=>{

        const {id}=req.params
   let post =posts.find((post)=> id===post.id)
    res.render("edit.ejs",{post})
})
app.listen(port,()=>{
    console.log(`your port is`,port)
})
