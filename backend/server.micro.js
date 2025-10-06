import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import jwt from "jsonwebtoken";
import Contact from "./db/contact.js";
import User from "./db/user.js";
import Skill from "./db/skill.js";
import Project from "./db/project.js";

dotenv.config();
const app = express();
const JWT_SECRET = process.env.JWT_SECRET || "your-secret-key";
app.use(cors()); app.use(express.json());

mongoose.connect(process.env.MONGODB_URI, { dbName: process.env.DB_NAME })
  .then(()=>console.log("Server DB ready"))
  .catch(e=>console.error("DB error", e));

const auth=(req,res,next)=>{const h=req.headers.authorization; if(!h)return res.status(401).json({error:"No token"}); jwt.verify(h.split(" ")[1],JWT_SECRET,(e,u)=>{if(e)return res.status(403).json({error:"Bad token"}); req.user=u; next();});};
const ADM=["nivi422@gmail.com","admin@example.com"]; const admin=async(req,res,next)=>{try{const u=await User.findById(req.user.userId); if(!u||!ADM.includes(u.email))return res.status(403).json({error:"Forbidden"}); next();}catch{res.status(500).json({error:"Server error"});}};

app.post("/api/auth/signup",async(req,res)=>{try{const {name,email,password}=req.body; if(!name||!email||!password)return res.status(400).json({error:"All fields"}); if(password.length<6)return res.status(400).json({error:"Password >=6"}); if(await User.findOne({email}))return res.status(400).json({error:"Exists"}); const user=new User({name,email,password}); await user.save(); const token=jwt.sign({userId:user._id},JWT_SECRET,{expiresIn:"7d"}); res.status(201).json({message:"Created",token,user:{id:user._id,name:user.name,email:user.email}});}catch{res.status(500).json({error:"Server error"});}});
app.post("/api/auth/login",async(req,res)=>{try{const {email,password}=req.body; if(!email||!password)return res.status(400).json({error:"Missing"}); const u=await User.findOne({email}); if(!u||!(await u.comparePassword(password)))return res.status(400).json({error:"Invalid"}); const token=jwt.sign({userId:u._id},JWT_SECRET,{expiresIn:"7d"}); res.json({message:"OK",token,user:{id:u._id,name:u.name,email:u.email}});}catch{res.status(500).json({error:"Server error"});}});
app.post("/api/auth/logout",(_req,res)=>res.json({message:"Bye"}));

app.get("/api/skills",async(_req,res)=>{try{res.json(await Skill.find());}catch{res.status(500).json({error:"Fetch skills"});}});
app.get("/api/projects",async(_req,res)=>{try{res.json(await Project.find());}catch{res.status(500).json({error:"Fetch projects"});}});
app.get("/api/contacts",async(_req,res)=>{try{res.json(await Contact.find());}catch{res.status(500).json({error:"Fetch contacts"});}});
app.post("/api/contact",async(req,res)=>{try{const {name,email,message}=req.body; if(!name||!email||!message)return res.status(400).json({error:"All fields"}); const c=new Contact({name,email,message}); await c.save(); res.json({success:true,message:"Saved"});}catch{res.status(500).json({error:"Server error"});}});

app.post("/api/projects",auth,admin,async(req,res)=>{try{const {title,description,github,live,imageUrl}=req.body; if(!title||!description)return res.status(400).json({error:"Title/desc"}); const p=new Project({title,description,github:github||"",live:live||"",imageUrl:imageUrl||""}); await p.save(); res.status(201).json({message:"Created",project:p});}catch{res.status(500).json({error:"Server error"});}});
app.put("/api/projects/:id",auth,admin,async(req,res)=>{try{const {id}=req.params; const {title,description,github,live,imageUrl}=req.body; const p=await Project.findByIdAndUpdate(id,{title,description,github,live,imageUrl},{new:true}); if(!p)return res.status(404).json({error:"Not found"}); res.json({message:"Updated",project:p});}catch{res.status(500).json({error:"Server error"});}});
app.delete("/api/projects/:id",auth,admin,async(req,res)=>{try{const {id}=req.params; const d=await Project.findByIdAndDelete(id); if(!d)return res.status(404).json({error:"Not found"}); res.json({message:"Deleted"});}catch{res.status(500).json({error:"Server error"});}});

app.post("/api/skills",auth,admin,async(req,res)=>{try{const {name,level,category,iconUrl}=req.body; if(!name||!level||!category)return res.status(400).json({error:"Missing"}); const s=new Skill({name,level,category,iconUrl:iconUrl||""}); await s.save(); res.status(201).json({message:"Created",skill:s});}catch{res.status(500).json({error:"Server error"});}});
app.put("/api/skills/:id",auth,admin,async(req,res)=>{try{const {id}=req.params; const {name,level,category,iconUrl}=req.body; const s=await Skill.findByIdAndUpdate(id,{name,level,category,iconUrl},{new:true}); if(!s)return res.status(404).json({error:"Not found"}); res.json({message:"Updated",skill:s});}catch{res.status(500).json({error:"Server error"});}});
app.delete("/api/skills/:id",auth,admin,async(req,res)=>{try{const {id}=req.params; const d=await Skill.findByIdAndDelete(id); if(!d)return res.status(404).json({error:"Not found"}); res.json({message:"Deleted"});}catch{res.status(500).json({error:"Server error"});}});

const PORT=process.env.PORT||5000; app.listen(PORT,()=>console.log(`Server ${PORT}`));
