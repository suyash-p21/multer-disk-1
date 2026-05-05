const multer = require('multer')
const express = require('express')
const path = require('path')

// storage cofig
const storage = multer.diskStorage({
    destination: (req, file , cb) =>{
        cb(null, 'uploads/')
    },
    filename: (req, file, cb) =>{
        const uniqueName = Date.now() + '-' + Math.round(Math.random() * 1E9)
        cb(null, uniqueName + path.extname(file.originalname))
    }
})

//file filter 
const fileFilter = (req, file, cb) =>{
    if(file.mimetype.startsWith('image')){
        cb(null, true)
    }else{
        cb(new Error('Only image files allowed'), false)
    }
}

const upload = multer({
    storage,
    fileFilter,
    limits: {fileSize: 2 * 1024 * 1024} //  2mb
})

module.exports = upload 