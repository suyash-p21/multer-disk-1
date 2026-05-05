require('dotenv').config()

const express = require('express')
const app = express()
require('./config/db')
const userRouter = require('./routes/user')
const path = require('path')
const { error } = require('console')

app.use('/uploads', express.static(path.join(__dirname, 'uploads')))
app.use(express.json())
app.use('/api/user', userRouter)

// global error handle
app.use((err, req, res, next) => {
    res.status(400).json({
        error: err.message
    })
})

app.listen(3000, ()=> {
console.log('Server running at http://localhost:3000')})
