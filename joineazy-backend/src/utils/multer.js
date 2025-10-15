const multer = require('multer');
const path = require('path');

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename: (req, file, cb) =>
    cb(null, Date.now() + '-' + file.originalname.replace(/\s+/g, ''))
});

const upload = multer({
  storage,
  fileFilter: (req, file, cb) => {
   
    cb(null, true);
  },
  limits: { fileSize: 10 * 1024 * 1024 }
});

module.exports = upload;
