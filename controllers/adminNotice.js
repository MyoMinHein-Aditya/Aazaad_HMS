const fs = require('fs')
const getLogin = require('./getLogin')

function adminNotice(req,res){
    let login = getLogin(req)
    if(login.role != 'admin'){
        return res.redirect('/common-login')
    }
    if(!req.body.notice){
        return res.send('Please write a notice')
    }

    let userarr = JSON.parse(fs.readFileSync('database/users.json','utf-8'))
    let curradmin = userarr.find(function(usr){
        return usr.user_email == login.email
    })
    curradmin.notices.push({ notice_id : Date.now(), text : req.body.notice })

    fs.writeFileSync('database/users.json',JSON.stringify(userarr),'utf-8')
    res.redirect('/superadminpage')
}

module.exports = adminNotice
