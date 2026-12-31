const fs = require('fs')
const getLogin = require('./getLogin')

function applyLeave(req,res){
    let login = getLogin(req)
    let userarr = JSON.parse(fs.readFileSync('database/users.json','utf-8'))
    let curruser = userarr.find(function(usr){
        return usr.user_email == login.email
    })
    if(login.role != 'student' || curruser == undefined){
        return res.redirect('/common-login')
    }
    if(!req.body.fromdate || !req.body.todate || !req.body.reason){
        return res.send('Please fill in every field')
    }
    if(req.body.todate < req.body.fromdate){
        return res.send('The to date cannot be before the from date')
    }

    let hostelarr = JSON.parse(fs.readFileSync('database/hostels.json','utf-8'))
    let currhostel = hostelarr.find(function(hstl){
        return hstl.hostel_id == curruser.hostel_id
    })
    currhostel.leaves.push({
        leave_id : Date.now(),
        user_id : curruser.user_id,
        user_name : curruser.user_name,
        from_date : req.body.fromdate,
        to_date : req.body.todate,
        reason : req.body.reason,
        status : 'Pending'
    })

    fs.writeFileSync('database/hostels.json',JSON.stringify(hostelarr),'utf-8')
    res.redirect('/studentadminpage')
}

module.exports = applyLeave
