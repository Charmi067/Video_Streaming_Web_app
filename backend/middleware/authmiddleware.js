const jwt = require('jsonwebtoken');
const jwtauthmiddleware = (req,res,next)=>{
    try{
    authheaders = req.headers['authorization']
    if(!authheaders){
        return res.status(401).json({message:"No token provided"})
    }
    const token = authheaders.split(' ')[1]
    const decodeddata=jwt.verify(token,process.env.SECRET_KEY);
    req.user = decodeddata;
    next();
}catch(err){
    console.error(err);
    return res.status(500).json({message:"Internal server error during authentication"});
}
}

const generateToken = (user)=>{
    const payload = {
        id: user._id,
        username: user.username,
        email: user.email,
        profilepicture:user.profilepicture,
        subscribers:user.subscribers,
        subscribedusers:user.subscribedusers
    }
    return jwt.sign(payload,process.env.SECRET_KEY);
}
module.exports = {jwtauthmiddleware,generateToken}