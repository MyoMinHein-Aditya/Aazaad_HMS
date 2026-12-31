const fs = require('fs')
const getLogin = require('./getLogin')

function deleteUser(req,res){
    if(getLogin(req).role != 'admin'){
        return res.redirect('/common-login')
    }

    let userarr = JSON.parse(fs.readFileSync('database/users.json','utf-8'))
    let newuserarr = userarr.filter(function(usr){
        return usr.user_id != req.body.userid || usr.role == 'admin'
    })

    fs.writeFileSync('database/users.json',JSON.stringify(newuserarr),'utf-8')
    res.redirect('/superadminpage')
}

module.exports = deleteUser
