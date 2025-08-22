    const multer = require('multer');
    const path = require('path')
    const fs = require('fs');
    const storage = multer.diskStorage({
        destination:(req,file,cb)=>{
            cb(null,'upload/video');
        },    filename :(req,file,cb)=>{
        const uniquefilename = Date.now()+path.extname(file.originalname);
        cb(null,uniquefilename);
        }

    })

    const filter = (req,file,cb)=>{
        const allowedTypes = /mp4|mkv|mov|avi/;
        const mimeType = allowedTypes.test(file.mimetype);
        const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
        if(mimeType && extname){
            return cb(null,true);
        }
        cb(null,false);
    }
    const upload = multer({
        storage:storage,
        fileFilter:filter,
          limits: { fileSize: 500 * 1024 * 1024 } // 500 MB
    })
    module.exports = upload;