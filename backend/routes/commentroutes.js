const express = require('express')
const router = express.Router();
const {jwtauthmiddleware} = require('../middleware/authmiddleware')
const { createComment, getcommentsByVideoId, deleteComment, updateComment}=require('../controllers/commentcontroller')
router.post('/post/:id',jwtauthmiddleware,createComment)
router.get('/getcommentsOFVideo/:id',getcommentsByVideoId)
router.put('/update/:id',jwtauthmiddleware,updateComment)
router.delete('/delete/:id',jwtauthmiddleware,deleteComment)

module.exports = router;