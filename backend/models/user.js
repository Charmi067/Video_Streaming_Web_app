const mongoose = require('mongoose')
const bcrypt = require('bcrypt')
const userSchema = new mongoose.Schema({
    username :{
        type:String,
        required : true,
        unique:true,
    },
    password:{
        type:String,
        required:true,
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    profilepicture:{
        type:String,
        
    },
    profilepicturetype:{
        type:String,
    },
    subscribers:
        {
        type:[String],                           
        default:[],
        ref:'user'
}
    ,
    subscribedusers:{
        type:[String],
        default:[],
        ref:'user'
    },
    createdAt:{
        type:Date,
        default:Date.now
    }
})
userSchema.pre('save',async function(next){
    const user = this//here this refers to the user document
    if(!user.isModified('password')) return next()
    const salt = await bcrypt.genSalt(10)
    user.password = await bcrypt.hash(user.password,salt)
    next()
})
userSchema.methods.comparePassword = async function(candidatepassword){
    const isMatch = await bcrypt.compare(candidatepassword,this.password)
    return isMatch;
}

module.exports = mongoose.model('user',userSchema)
