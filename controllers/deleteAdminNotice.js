const fs = require('fs')
const getLogin = require('./getLogin')

function deleteAdminNotice(req,res){
    let login = getLogin(req)
    if(login.role != 'admin'){
        return res.redirect('/common-login')
    }

    let userarr = JSON.parse(fs.readFileSync('database/users.json','utf-8'))
    let curradmin = userarr.find(function(usr){
        return usr.user_email == login.email
    })
    curradmin.notices = curradmin.notices.filter(function(ntc){
        return ntc.notice_id != req.body.noticeid
    })

    fs.writeFileSync('database/users.json',JSON.stringify(userarr),'utf-8')
    res.redirect('/superadminpage')
}

module.exports = deleteAdminNotice
