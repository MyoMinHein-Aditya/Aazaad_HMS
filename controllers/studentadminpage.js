const fs = require('fs')
const getLogin = require('./getLogin')

function studentadminpage(req,res){
    let login = getLogin(req)
    let userarr = JSON.parse(fs.readFileSync('database/users.json','utf-8'))
    let curruser = userarr.find(function(usr){
        return usr.user_email == login.email
    })
    if(login.role != 'student' || curruser == undefined){
        return res.redirect('/common-login')
    }

    let hostelarr = JSON.parse(fs.readFileSync('database/hostels.json','utf-8'))
    let currhostel = hostelarr.find(function(hstl){
        return hstl.hostel_id == curruser.hostel_id
    })
    if(currhostel == undefined){
        return res.send('You are not added to any hostel')
    }

    let admin = userarr.find(function(usr){
        return usr.role == 'admin'
    })
    let roommates = userarr.filter(function(usr){
        return usr.hostel_id == curruser.hostel_id && usr.room_no == curruser.room_no && usr.role == 'student' && usr.user_id != curruser.user_id
    })

    res.render('studentadminpage.ejs', { user: curruser, hostel: currhostel, admin: admin, roommates: roommates })
}

module.exports = studentadminpage
