const fs = require('fs')
const getLogin = require('./getLogin')

function addComplaint(req,res){
    let login = getLogin(req)
    let userarr = JSON.parse(fs.readFileSync('database/users.json','utf-8'))
    let curruser = userarr.find(function(usr){
        return usr.user_email == login.email
    })
    if(login.role != 'student' || curruser == undefined){
        return res.redirect('/common-login')
    }
    if(!req.body.complaint){
        return res.send('Please write your complaint')
    }

    let hostelarr = JSON.parse(fs.readFileSync('database/hostels.json','utf-8'))
    let currhostel = hostelarr.find(function(hstl){
        return hstl.hostel_id == curruser.hostel_id
    })
    currhostel.complaints.push({
        complaint_id : Date.now(),
        user_id : curruser.user_id,
        user_name : curruser.user_name,
        text : req.body.complaint,
        status : 'Pending'
    })

    fs.writeFileSync('database/hostels.json',JSON.stringify(hostelarr),'utf-8')
    res.redirect('/studentadminpage')
}

module.exports = addComplaint
