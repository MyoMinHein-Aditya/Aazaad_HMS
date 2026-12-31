const express = require('express')
const cookieparser = require('cookie-parser')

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

// Controllers for Super Admin
const registerHostel = require('./controllers/registerHostel')
const deleteHostel = require('./controllers/deleteHostel')
const deleteUser = require('./controllers/deleteUser')
const adminNotice = require('./controllers/adminNotice')
const deleteAdminNotice = require('./controllers/deleteAdminNotice')

// Controllers for Rector Admin 
const addRoom = require('./controllers/addRoom')
const deleteRoom = require('./controllers/deleteRoom')
const registerUser = require('./controllers/registerUser')
const giveRoom = require('./controllers/giveRoom')
const solveComplaint = require('./controllers/solveComplaint')
const updateLeave = require('./controllers/updateLeave')
const addNotice = require('./controllers/addNotice')
const deleteNotice = require('./controllers/deleteNotice')
const addComplaint = require('./controllers/addComplaint')
const applyLeave = require('./controllers/applyLeave')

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
server.post('/delete-hostel', deleteHostel)
server.post('/delete-user', deleteUser)
server.post('/admin-notice', adminNotice)
server.post('/delete-admin-notice', deleteAdminNotice)
server.post('/add-room', addRoom)
server.post('/delete-room', deleteRoom)
server.post('/register-user', registerUser)
server.post('/give-room', giveRoom)
server.post('/solve-complaint', solveComplaint)
server.post('/update-leave', updateLeave)
server.post('/add-notice', addNotice)
server.post('/delete-notice', deleteNotice)
server.post('/add-complaint', addComplaint)
server.post('/apply-leave', applyLeave)


server.listen(5000, () => {
    console.log("Sun rha hai na tuuuuuu")
    console.log("Sun rha hu mai on port 5000")
})
