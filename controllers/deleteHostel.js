const fs = require('fs')
const getLogin = require('./getLogin')

function deleteHostel(req,res){
    if(getLogin(req).role != 'admin'){
        return res.redirect('/common-login')
    }

    let hostelarr = JSON.parse(fs.readFileSync('database/hostels.json','utf-8'))
    let userarr = JSON.parse(fs.readFileSync('database/users.json','utf-8'))
    let newhostelarr = hostelarr.filter(function(hstl){
        return hstl.hostel_id != req.body.hostelid
    })
    let newuserarr = userarr.filter(function(usr){
        return usr.hostel_id != req.body.hostelid
    })

    fs.writeFileSync('database/hostels.json',JSON.stringify(newhostelarr),'utf-8')
    fs.writeFileSync('database/users.json',JSON.stringify(newuserarr),'utf-8')
    res.redirect('/superadminpage')
}

module.exports = deleteHostel
