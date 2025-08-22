const report = require('../models/report')
const reportcontent = async (req,res)=>{
    try{
        const {targetid,reason,targettype}=req.body;        
        
    if (!targetid || !targettype || !reason) {
      return res.status(400).json({ message: "All fields are required" });
    }
    
    const newReport = new report({
      reporter: req.user.id,
      targetid,
      targettype,
      reason
    });
    
    const response = await newReport.save();
     res.status(201).json({ message: "Report submitted successfully", report: response });

    }catch(err){
        console.log(err)
        res.status(500).json({message:"internal server error"})
    }
}
// (Optional) Admin get all reports
const getallreports = async (req, res) => {
  try {
    const reports = await report.find()
      .populate("reporter", "username email")
      .sort({ createdAt: -1 });

    res.status(200).json(reports);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ message: "Server error" });
  }
};
//(optional)only admin can update the status
const updatereportstatus = async (req,res)=>{
    try{
        const reportid = req.params.id;
        const {status} = req.body;
        if(!['pending','reviewed','resolved'].includes(status)){
            res.status(400).json({message:"invalid status value"})
        }
        const updatedreport = await report.findByIdAndUpdate(reportid,{status:status},{new:true})
        if (!updatedreport) {
      return res.status(404).json({ message: "Report not found" });
    }   
        
    res.status(200).json({ message: "Report status updated", report: updatedreport });



    }catch(err){
        console.log(err.message)
        res.status(500).json({message:"internal server error"})
    }
}
module.exports ={reportcontent,getallreports,updatereportstatus}