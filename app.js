const express = require('express')
const cookieparser = require('cookie-parser')
const userSchema = require('./model/userSchema')
const hostelSchema = require('./model/hostelSchema')

// Controllers for Common Pages
const home = require('./controllers/home')
const AdminRegisterpage = require('./controllers/AdminRegisterpage')
const commonloginpage = require('./controllers/commonloginpage')
const commonLogin = require('./controllers/commonLogin')
const logout = require('./controllers/logout')

// Controllers for Admin Pages
const superadminpage = require('./controllers/superadminpage')
const hosteladminpage = require('./controllers/hosteladminpage')
const ractoradminpage = require('./controllers/ractoradminpage')
const studentadminpage = require('./controllers/studentadminpage')
const adminRegistration = require('./controllers/adminRegistration')
const registerHostel = require('./controllers/registerHostel')
const registerUser = require('./controllers/registerUser')
const registerRector = require('./controllers/registerRector')
const server = express()

// Middleware
server.use(express.json({ limit: '100kb' }))
server.use(express.urlencoded({ extended: true }))
server.use(cookieparser())
server.set('view engine', 'ejs')

// GET Routes
server.get('/', home)
server.get('/admin-register', AdminRegisterpage)
server.get('/common-login', commonloginpage)
server.get('/logout', logout)
server.get('/superadminpage', superadminpage)
server.get('/hosteladminpage', hosteladminpage)
server.get('/ractoradminpage', ractoradminpage)
server.get('/studentadminpage', studentadminpage)

// POST Routes
server.post('/admin-registration', adminRegistration)
server.post('/common-login', commonLogin)
server.post('/register-hostel', registerHostel)
server.post('/register-user', registerUser)
server.post('/register-rector', registerRector)

server.get('/home', async (req,res)=>{
    let allUsers = await userSchema.find();
    console.log(allUsers)
    res.render('home.ejs', {allUsers})
})

const mongoose = require('mongoose')
mongoose.connect('mongodb://localhost:27017').then(() => {
    console.log("Connected to MongoDB")
})

server.listen(5000, () => {
    console.log("Sun rha hai na tuuuuuu")
    console.log("Sun rha hu mai on port 5000")
})
