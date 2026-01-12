const multer = require('multer')
const fs= require('fs')//file system
const path= require('path')//path- pathnameof file
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    let dest= 'public/uploads'
    if(!fs.existsSync(dest)){
        fs.mkdirSync(dest, {recursive:true})
    }
    cb(null, dest)
  },
  filename: function (req, file, cb) {
    let extname= path.extname(file.originalname)
    let basename= path.basename(file.originalname,extname)
    let fieldname= file.fieldname
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9)
    let filename= fieldname + '-'+ basename + '-' + uniqueSuffix + extname
    cb(null, filename)
  }
})

const upload = multer({ storage: storage ,
    limits:{
        fileSize:2000000
    }
    
})
module.exports = upload