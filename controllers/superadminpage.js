const fs = require('fs')
const getLogin = require('./getLogin')
const mongoose = require('mongoose')
const userSchema = require('../model/userSchema')
const hostelSchema = require('../model/hostelSchema')

async function superadminpage(req,res){
    let login = getLogin(req)
    if(login.role != 'admin'){
        return res.redirect('/common-login')
    }

    let userarr = await userSchema.find()
    let hostelarr = await hostelSchema.find()
    res.render('superadminpage.ejs', { users: userarr, hostels: hostelarr })
}

module.exports = superadminpage
