const fs = require('fs')
const getLogin = require('./getLogin')
const mongoose = require('mongoose')
const userSchema = require('../model/userSchema')
const hostelSchema = require('../model/hostelSchema')

async function ractoradminpage(req,res){
    let login = getLogin(req)
    // let userarr = JSON.parse(fs.readFileSync('database/users.json','utf-8'))
    let curruser = await userSchema.findOne({ user_email: login.email })
    if(login.role != 'ractor' || curruser == undefined){
        return res.redirect('/common-login')
    }

    // let hostelarr = JSON.parse(fs.readFileSync('database/hostels.json','utf-8'))
    let currhostel = await hostelSchema.findOne({ hostel_id: curruser.hostel_id })
    // let students = userarr.filter(function(usr){
    //     return usr.role == 'student' && usr.hostel_id == currhostel.hostel_id
    // })

    res.render('ractoradminpage.ejs', { user: curruser, hostel: currhostel, students: students })
}

module.exports = ractoradminpage
