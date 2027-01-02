const bcrypt = require('bcrypt')
const getLogin = require('./getLogin')
const userSchema = require('../model/userSchema')
const hostelSchema = require('../model/hostelSchema')

async function registerUser(req,res){
    let login = getLogin(req)
    let currhostel = await hostelSchema.findOne({ hostel_email: login.email })
    if(login.role != 'hostel' || currhostel == undefined){
        return res.redirect('/common-login')
    }
    if(!req.body.username || !req.body.useremail || !req.body.userpassword){
        return res.send('Please fill in every field')
    }
    if(req.body.userrole != 'ractor' && req.body.userrole != 'student'){
        return res.send('Choose ractor or student')
    }

    let curruser = await userSchema.findOne({ user_email: req.body.useremail })

    if(curruser != undefined){
        return res.send('This email is already registered')
    }else{
        let hash = bcrypt.hashSync(req.body.userpassword,10)
        let newUser = new userSchema({
            user_name : req.body.username,
            user_email : req.body.useremail,
            user_password : hash,
            role : req.body.userrole
        })
        await newUser.save()
        return res.redirect('/superadminpage')
    }
}

module.exports = registerUser
