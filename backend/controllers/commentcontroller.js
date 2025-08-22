const comment = require('../models/comments')

const Video = require('../models/video');
const user= require("../models/user");
const createComment = async (req,res)=>{
    try{
        const {text}=req.body;
        const video = req.params.id;
        //check if text and videoid are provided
        if(!text ||!video){
            return res.status(400).json({message:"text and videoid are required"});
        }
        const newComment = new comment({
            user:req.user.id,
            video,
            text:text
        });
        const savedcomment =await newComment.save();
        //push the comment id to the video comments array
        const videodocument = await Video.findById(video);
        videodocument.comments.push(savedcomment._id);
        await videodocument.save();
        res.status(201).json({message:"comment created successfully",comment:savedcomment});
    }catch(err){
        console.log(err);
        res.status(500).json({message:"server error"})
    }
}
const getcommentsByVideoId = async (req,res)=>{
    try{
        const videoid = req.params.id;
        const comments = await comment.find({video:videoid}).populate('username','profilepicture').sort({createdAt:-1})
        if(!comments || comments.length===0){
            return res.status(404).json({message:"No Comments Found For This Video"})
        }
        res.status(200).json({message:"Comments Found ",comments:comments})

    }catch(err){
        console.log(err.message)
        res.status(500).json({message:"server error",error:err.message})
    }
}
const deleteComment =async (req,res)=>{
    try{
        const commentid = req.params.id;
        const commentTodelete = await comment.findById(commentid);
        if(!commentTodelete){
            return res.status(404).json({message:"Comment not found"});
        }
        //check if the logged-in user is the author of the comment
        if(commentTodelete.user.toString()!==req.user.id.toString()){
            return res.status(403).json({message:"You Are Not Authorized To Delete This Comment"})

        }
        await comment.findByIdAndDelete(commentid)
        res.status(200).json({message:"comment deleted Successfully"})

    }catch(err){
        console.log(err.message);
        res.status(500).json({message:'server error',error :err.message})
    }
}

const updateComment = async (req,res)=>{
    try{
        const commentid = req.params.id;
        const {text}=req.body;
        const commentToUpdate = await comment.findById(commentid)
        if(!commentToUpdate){
            return res.status(404).json({message:"comment not found"})
        }
        if(commentToUpdate.user.toString()!==req.user.id.toString()){
            return res.status(403).json({message:"You Are Not Allowed To Update This Comment"})
        }
        const UpdatedComment = await comment.findByIdAndUpdate(commentid,{
            text:text||commentToUpdate.text,
        
        },{
            new:true,
            runValidators:true,
        })
        res.status(200).json({message:"comment updated successfully",comment:UpdatedComment})

    }catch(err){
        console.log(err.message)
        res.status(500).json({message:"server error",error:err.message})
    }
}
module.exports = { createComment, getcommentsByVideoId, deleteComment, updateComment}