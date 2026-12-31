const fs = require('fs')
const getLogin = require('./getLogin')

function addNotice(req,res){
    let login = getLogin(req)
    let userarr = JSON.parse(fs.readFileSync('database/users.json','utf-8'))
    let curruser = userarr.find(function(usr){
        return usr.user_email == login.email
    })
    if(login.role != 'ractor' || curruser == undefined){
        return res.redirect('/common-login')
    }
    if(!req.body.notice){
        return res.send('Please write a notice')
    }

    let hostelarr = JSON.parse(fs.readFileSync('database/hostels.json','utf-8'))
    let currhostel = hostelarr.find(function(hstl){
        return hstl.hostel_id == curruser.hostel_id
    })
    currhostel.notices.push({ notice_id : Date.now(), text : req.body.notice })

    fs.writeFileSync('database/hostels.json',JSON.stringify(hostelarr),'utf-8')
    res.redirect('/ractoradminpage')
}

module.exports = addNotice
