const mongoose = require('mongoose')
const { type } = require('os')
const videoSchema = new mongoose.Schema({
   user:{
    type:mongoose.Schema.Types.ObjectId,
    ref:'user',
    required:true
   },
   title:{
    type:String,
    required:true
   },
   description:{
    type:String,
    required:true
   },
   videourl:{
    type:String,
    required:true
   },
   thumbnailurl:{
    type:String,
    required:true
   },
   likes:[
    {
        type:mongoose.Schema.Types.ObjectId,
        ref:'user'
    }
   ],
   dislikes:[
    {
        type:mongoose.Schema.Types.ObjectId,
        ref:'user'
    }
   ],
   tags:[{
       type:String,
       required:true
   }],
   comments: [
  {
    type: mongoose.Schema.Types.ObjectId,
    ref: "comment",
  }
],
    views:{
        type:Number,
        default:0
    }
})
module.exports = mongoose.model('video',videoSchema)
