const fs = require('fs')
const getLogin = require('./getLogin')

function superadminpage(req,res){
    let login = getLogin(req)
    if(login.role != 'admin'){
        return res.redirect('/common-login')
    }

    let userarr = JSON.parse(fs.readFileSync('database/users.json','utf-8'))
    let hostelarr = JSON.parse(fs.readFileSync('database/hostels.json','utf-8'))
    let curradmin = userarr.find(function(usr){
        return usr.user_email == login.email
    })

    res.render('superadminpage.ejs', { users: userarr, hostels: hostelarr, admin: curradmin })
}

module.exports = superadminpage
