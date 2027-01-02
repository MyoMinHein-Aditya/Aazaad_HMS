const fs = require('fs')
const getLogin = require('./getLogin')
const mongoose = require('mongoose')

async function studentadminpage(req,res){
    let login = getLogin(req)
    //let userarr = JSON.parse(fs.readFileSync('database/users.json','utf-8'))
    let curruser = await userSchema.findOne({ user_email: login.email })
    if(login.role != 'student' || curruser == undefined){
        return res.redirect('/common-login')
    }

    // let hostelarr = JSON.parse(fs.readFileSync('database/hostels.json','utf-8'))
    let currhostel = await hostelSchema.findOne({ hostel_id: curruser.hostel_id })
    if(currhostel == undefined){
        return res.send('You are not added to any hostel')
    }

    let admin = await userSchema.findOne({ role: 'admin' })
    let roommates = await userSchema.find({
        hostel_id: curruser.hostel_id,
        room_no: curruser.room_no,
        role: 'student',
        user_id: { $ne: curruser.user_id }
    })

    res.render('studentadminpage.ejs', { user: curruser, hostel: currhostel, admin: admin, roommates: roommates })
}

module.exports = studentadminpage
