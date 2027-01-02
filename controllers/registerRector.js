const bcrypt = require('bcrypt')
const getLogin = require('./getLogin')
const userSchema = require('../model/userSchema')
const hostelSchema = require('../model/hostelSchema')

async function registerRector(req, res) {
    const login = getLogin(req)
    if(login.role != 'admin'){
        return res.redirect('/common-login')
    }
    if(!req.body.rectorname || !req.body.rectoremail || !req.body.rectorpassword){
        return res.send('Please fill in every field')
    }

    const currrector = await userSchema.findOne({ user_email: req.body.rectoremail })
    if(currrector != undefined){
        return res.send('This email is already registered')
    }

    const hash = bcrypt.hashSync(req.body.rectorpassword, 10)
    const newRector = new userSchema({
        user_name: req.body.rectorname,
        user_email: req.body.rectoremail,
        user_password: hash,
        role: 'ractor'
    })

    await newRector.save()
    return res.redirect('/superadminpage')
}

module.exports = registerRector
