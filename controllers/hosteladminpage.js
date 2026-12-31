const fs = require('fs')
const getLogin = require('./getLogin')

function hosteladminpage(req,res){
    let login = getLogin(req)
    let hostelarr = JSON.parse(fs.readFileSync('database/hostels.json','utf-8'))
    let currhostel = hostelarr.find(function(hstl){
        return hstl.hostel_email == login.email
    })
    if(login.role != 'hostel' || currhostel == undefined){
        return res.redirect('/common-login')
    }

    let userarr = JSON.parse(fs.readFileSync('database/users.json','utf-8'))
    let hostelusers = userarr.filter(function(usr){
        return usr.hostel_id == currhostel.hostel_id
    })

    res.render('hosteladminpage.ejs', { hostel: currhostel, users: hostelusers })
}

module.exports = hosteladminpage
