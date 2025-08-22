    const express = require('express')
    const {uploadVideo,getAllVideos,updateVideo,deleteVideo,getVideoById,likevideo,dislikevideo,increseview ,Myvideos ,likedvideos }=require('../controllers/videocontroller')
    const router = express.Router();
    const upload = require('../middleware/multer')
    const {jwtauthmiddleware} = require('../middleware/authmiddleware')

    // Route to upload video
    router.post('/upload',jwtauthmiddleware,upload.single('video'),uploadVideo)
    router.get('/getAllVideos',getAllVideos)
    router.put('/update/:id',jwtauthmiddleware, upload.single('video'),updateVideo)
    router.delete('/delete/:id',jwtauthmiddleware,deleteVideo)
    router.get('/VideoByid/:id',getVideoById)
    router.post("/:id/like", jwtauthmiddleware, likevideo);
    router.post("/:id/dislike",jwtauthmiddleware, dislikevideo);
    router.put('/:id/view',increseview)
    router.get('/likedvideos',jwtauthmiddleware,likedvideos)
    router.get('/Myvideos',jwtauthmiddleware,Myvideos)
    module.exports = router;