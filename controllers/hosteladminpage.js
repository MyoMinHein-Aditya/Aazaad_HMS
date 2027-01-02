const getLogin = require('./getLogin')
const userSchema = require('../model/userSchema')
const hostelSchema = require('../model/hostelSchema')

async function hosteladminpage(req,res){
    let login = getLogin(req)
    let currhostel = await hostelSchema.findOne({ hostel_email: login.email })
    if(login.role != 'hostel' || currhostel == undefined){
        return res.redirect('/common-login')
    }

    // let userarr = JSON.parse(fs.readFileSync('database/users.json','utf-8'))
    let hostelusers = await userSchema.find({ hostel_id: currhostel._id })

    res.render('hosteladminpage.ejs', { hostel: currhostel, users: hostelusers })
}

module.exports = hosteladminpage
