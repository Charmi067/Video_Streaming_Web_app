const subscription = require('../models/subscription')
const user = require("../models/user")

const subscribedTo =async (req,res)=>{
    try{
        const targetid = req.params.id;
        const userid= req.user.id;
        const targetuser = await user.findById(targetid)
        if(userid==targetid){
            console.log("you can not subscribe to your self");
            return res.status(403).json({message:"you can not subscribe to your self"})
        }
        if(!targetuser){
            res.status(404).json({message:"Target user not found"})
        }
        if(targetuser.subscribers.includes(userid)){
            return res.status(400).json({message:"you are already subscribed to this user"})
        }

        const newsubscription = new subscription({
            subscriber:userid,
            subscribedTo:targetid
        })
        const response = await newsubscription.save();
        //update the subscriber count in the target user document
        // targetuser.subscribers +=1;
        targetuser.subscribers.push(userid)
        await targetuser.save();
        //update the subscribed users array in the subscriber user document
        const subscriber = await user.findById(userid)
        subscriber.subscribedusers.push(targetid)
        //]console.log(subscriber.subscribedusers)
        await subscriber.save()
        res.status(201).json({message:"Subscribed Successfully",subscription:response})
    }catch(err){
        console.log(err.message)
        res.status(500).json({message:"server error",error:err.message})
    }
}

const unsubscribedTo = async (req,res)=>{
    try{
        const targetid = req.params.id;
        const userid = req.user.id
        const targetuser = await user.findById(targetid)
        if(!targetuser){
            return res.status(404).json({message:"Target User Not Found"})
        }
        if(!targetuser.subscribers.includes(userid)){
            return res.status(400).json({message:"You Are Not Subscribed To This User"})
        }
        const currentuser = await user.findById(userid)
        currentuser.subscribedusers.pull(targetid)

        await currentuser.save();
        console.log(currentuser.subscribedusers)
        targetuser.subscribers.pull(userid)
        await targetuser.save()
        res.status(200).json({message:"unsubscribed successfully"})
    }
catch(err)
{
   console.log(err.message)
   res.status(500).json({message:"internal server error"})
}
}
const getsubscribers = async (req,res)=>{
    try{
        const subscriber = await user.find({subscribedusers:req.user.id})
        res.status(200).json({message:'subscribers Founded',subscribers:subscriber})

    }catch(err){
        console.log(err.message)
   res.status(500).json({message:"internal server error",message:err.message})
    }
}

const getsubscribedUsers= async(req,res)=>{
    try{
       const subscribeduser = await user.find({subscribers:req.user.id})
       res.status(200).json({message:'subscribers Founded',subscribedusers:subscribeduser})
    }catch(err){
        console.log(err.message)
   res.status(500).json({message:"internal server error",message:err.message})
    }
}
module.exports = {subscribedTo,unsubscribedTo,getsubscribers,getsubscribedUsers}