const fs = require('fs')
const getLogin = require('./getLogin')
const mongoose = require('mongoose')
const userSchema = require('../model/userSchema')

async function adminNotice(req,res){
    let login = getLogin(req)
    if(login.role != 'admin'){
        return res.redirect('/common-login')
    }
    if(!req.body.notice){
        return res.send('Please write a notice')
    }

    //let userarr = JSON.parse(fs.readFileSync('database/users.json','utf-8'))
    let curradmin = await userSchema.findOne({ user_email: login.email })
    curradmin.notices.push({ notice_id : Date.now(), text : req.body.notice })

    await curradmin.save()
    res.redirect('/superadminpage')
}

module.exports = adminNotice
