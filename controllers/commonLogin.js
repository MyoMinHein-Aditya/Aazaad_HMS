const fs = require('fs')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const chabi = require('../chabi')
const mongoose = require('mongoose')
const userSchema = require('../model/userSchema')
const hostelSchema = require('../model/hostelSchema')

async function commonLogin(req,res){
    if(!req.body.loginemail || !req.body.loginpassword){
        return res.send('Please fill in every field')
    }

    if(req.body.loginrole == "hostel"){
        // let hostelarr = JSON.parse(fs.readFileSync('database/hostels.json','utf-8'))
        
        let currhostel = await hostelSchema.findOne({ hostel_email: req.body.loginemail })
        if(currhostel != undefined){
            let compare = bcrypt.compareSync(req.body.loginpassword, currhostel.hostel_password)
            if(compare == true){
                let token = jwt.sign({email: currhostel.hostel_email, role: currhostel.role},chabi,{expiresIn : '1d'})
                res.cookie('jwttoken',token,{maxAge: 86400000,httpOnly: true})
                res.redirect('/hosteladminpage')
            }else{
                res.send('Invalid password')
            }
        }else{
            res.send('no hostels found !!')
        }
    }else{
        // let userarr = JSON.parse(fs.readFileSync('database/users.json','utf-8'))
        let curruser = await userSchema.findOne({ user_email: req.body.loginemail })
        if(curruser != undefined){
            let compare = bcrypt.compareSync(req.body.loginpassword, curruser.user_password)
            if(compare == true){
                let token = jwt.sign({email: curruser.user_email, role: curruser.role},chabi,{expiresIn : '1d'})
                res.cookie('jwttoken',token,{maxAge: 86400000,httpOnly: true})

                if(curruser.role == 'admin'){
                    res.redirect('/superadminpage')
                }else if(curruser.role == 'ractor'){
                    res.redirect('/ractoradminpage')
                }else if(curruser.role == 'student'){
                    res.redirect('/studentadminpage')
                }
            }else{
                res.send('Invalid password')
            }
        }else{
            res.send('no User found !!')
        }
    }
}

module.exports = commonLogin
