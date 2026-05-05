const express = require('express')
const router = express.Router()
const upload = require('../middleware/upload')
const User = require('../models/User')


router.post('/profile', upload.single('avatar'), async (req, res)=>{
   try {
    // if(!req.file){
    //     res.status(200).json({ message: "file required" })
    // }
    const user = await User.create({
      name: req.body.name,
      avatar: req.file.path
    })

    res.json({
      message: 'User created',
      user
    })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

module.exports = router