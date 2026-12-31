const fs = require('fs')
const bcrypt = require('bcrypt')

function adminRegistration(req,res){
    if(!req.body.adminname || !req.body.adminemail || !req.body.adminpassword){
        return res.send('Please fill in every field')
    }

    let userarr = JSON.parse(fs.readFileSync('database/users.json','utf-8'))
    let currentadmin = userarr.find(function(ad){
        return ad.role == 'admin'
    })
    let currentuser = userarr.find(function(usr){
        return usr.user_email == req.body.adminemail
    })

    if(currentadmin != undefined){
        res.send('Admin is already registered')
    }else if(currentuser != undefined){
        res.send('This email is already registered')
    }else{
        let hash = bcrypt.hashSync(req.body.adminpassword,10)
        userarr.push({
            user_id : Date.now(),
            user_name: req.body.adminname,
            user_email : req.body.adminemail,
            user_password : hash,
            role: 'admin',
            notices: []
        })

        fs.writeFileSync('database/users.json',JSON.stringify(userarr),'utf-8')
        res.send('Congratulations! You are Registered!!! <a href="/common-login">Login</a>')
    }
}

module.exports = adminRegistration
