const fs = require('fs')
const bcrypt = require('bcrypt')
const getLogin = require('./getLogin')

function registerHostel(req,res){
    if(getLogin(req).role != 'admin'){
        return res.redirect('/common-login')
    }
    if(!req.body.hostelname || !req.body.hostelemail || !req.body.hostelpassword){
        return res.send('Please fill in every field')
    }

    let hostelarr = JSON.parse(fs.readFileSync('database/hostels.json','utf-8'))
    let currhostel = hostelarr.find(function(hstl){
        return hstl.hostel_email == req.body.hostelemail
    })

    if(currhostel != undefined){
        res.send('This hostel is already registered')
    }else{
        let hash = bcrypt.hashSync(req.body.hostelpassword,10)
        hostelarr.push({
            hostel_id : Date.now(),
            hostel_name : req.body.hostelname,
            hostel_email : req.body.hostelemail,
            hostel_password : hash,
            role : 'hostel',
            rooms : [],
            complaints : [],
            leaves : [],
            notices : []
        })

        fs.writeFileSync('database/hostels.json',JSON.stringify(hostelarr),'utf-8')
        res.redirect('/superadminpage')
    }
}

module.exports = registerHostel
