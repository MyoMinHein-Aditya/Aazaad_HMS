const fs = require('fs')
const getLogin = require('./getLogin')

function updateLeave(req,res){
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
    let leave = currhostel.leaves.find(function(lv){
        return lv.leave_id == req.body.leaveid
    })

    if(leave != undefined && (req.body.status == 'Approved' || req.body.status == 'Rejected')){
        leave.status = req.body.status
        fs.writeFileSync('database/hostels.json',JSON.stringify(hostelarr),'utf-8')
    }
    res.redirect('/ractoradminpage')
}

module.exports = updateLeave
