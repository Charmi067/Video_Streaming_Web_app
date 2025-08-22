const express = require('express')
const router = express.Router()
const {signup,login}= require('../controllers/usercontroller')
const avatarUpload=require('../middleware/multer1')

router.post('/signup',avatarUpload.single('profilepicture'),signup)
router.post('/login',login)
module.exports = router