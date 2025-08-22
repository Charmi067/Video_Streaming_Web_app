const express= require('express')
const router = express.Router()
const {reportcontent,getallreports,updatereportstatus}=require('../controllers/reportcontroller')
const {jwtauthmiddleware}=require('../middleware/authmiddleware')
router.post('/post',jwtauthmiddleware,reportcontent)
router.get('/getAll',getallreports)
router.put('/statusupdate/:id',updatereportstatus)
module.exports = router