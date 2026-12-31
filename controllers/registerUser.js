const fs = require('fs')
const bcrypt = require('bcrypt')
const getLogin = require('./getLogin')

function registerUser(req,res){
    let login = getLogin(req)
    let hostelarr = JSON.parse(fs.readFileSync('database/hostels.json','utf-8'))
    let currhostel = hostelarr.find(function(hstl){
        return hstl.hostel_email == login.email
    })
    if(login.role != 'hostel' || currhostel == undefined){
        return res.redirect('/common-login')
    }
    if(!req.body.username || !req.body.useremail || !req.body.userpassword){
        return res.send('Please fill in every field')
    }
    if(req.body.userrole != 'ractor' && req.body.userrole != 'student'){
        return res.send('Choose ractor or student')
    }

    let userarr = JSON.parse(fs.readFileSync('database/users.json','utf-8'))
    let curruser = userarr.find(function(usr){
        return usr.user_email == req.body.useremail
    })

    if(curruser != undefined){
        res.send('This email is already registered')
    }else{
        let hash = bcrypt.hashSync(req.body.userpassword,10)
        userarr.push({
            user_id : Date.now(),
            user_name : req.body.username,
            user_email : req.body.useremail,
            user_password : hash,
            role : req.body.userrole,
            hostel_id : currhostel.hostel_id,
            room_no : ''
        })

        fs.writeFileSync('database/users.json',JSON.stringify(userarr),'utf-8')
        res.redirect('/hosteladminpage')
    }
}

module.exports = registerUser
