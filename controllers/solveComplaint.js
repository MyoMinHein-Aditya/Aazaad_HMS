const fs = require('fs')
const getLogin = require('./getLogin')

function solveComplaint(req,res){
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
    let complaint = currhostel.complaints.find(function(cmp){
        return cmp.complaint_id == req.body.complaintid
    })

    if(complaint != undefined){
        complaint.status = 'Solved'
        fs.writeFileSync('database/hostels.json',JSON.stringify(hostelarr),'utf-8')
    }
    res.redirect('/ractoradminpage')
}

module.exports = solveComplaint
