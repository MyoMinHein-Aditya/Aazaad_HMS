const fs = require('fs')
const getLogin = require('./getLogin')

function ractoradminpage(req,res){
    let login = getLogin(req)
    let userarr = JSON.parse(fs.readFileSync('database/users.json','utf-8'))
    let curruser = userarr.find(function(usr){
        return usr.user_email == login.email
    })
    if(login.role != 'ractor' || curruser == undefined){
        return res.redirect('/common-login')
    }

    let hostelarr = JSON.parse(fs.readFileSync('database/hostels.json','utf-8'))
    let currhostel = hostelarr.find(function(hstl){
        return hstl.hostel_id == curruser.hostel_id
    })
    let students = userarr.filter(function(usr){
        return usr.role == 'student' && usr.hostel_id == currhostel.hostel_id
    })

    res.render('ractoradminpage.ejs', { user: curruser, hostel: currhostel, students: students })
}

module.exports = ractoradminpage
