// models/User.js
const mongoose = require('mongoose')

const userSchema = new mongoose.Schema({
  name: String,
  avatar: String // store file path here
})

module.exports = mongoose.model('User', userSchema)