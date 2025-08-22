const multer = require("multer");
const path = require("path");

// Storage for profile pictures
const avatarStorage = multer.diskStorage((req,file,cb)=>{
  destination:(req,file,cb)=>{
    cb(null,'upload/profile')
  }
  filename:(req,file,cb)=>{
    const uniqueSuffix=Date.now() ;
    cb(null,uniqueSuffix+path.extname(file.originalname))
  }
});

// File filter for images only
const imageFilter = (req, file, cb) => {
  const fileTypes = /jpeg|jpg|png/;
  const extname = fileTypes.test(path.extname(file.originalname).toLowerCase());
  const mimetype = file.mimetype.startsWith("image/");

  if (extname && mimetype) {
    cb(null, true);
  } else {
    cb(new Error("Only image files (jpg, jpeg, png) are allowed!"));
  }
};

const avatarUpload = multer({
  storage: avatarStorage,
  fileFilter: imageFilter,
});

module.exports = avatarUpload;
