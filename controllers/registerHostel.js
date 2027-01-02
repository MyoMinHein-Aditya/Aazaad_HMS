const bcrypt = require('bcrypt')
const getLogin = require('./getLogin')
const hostelSchema = require('../model/hostelSchema')
const userSchema = require('../model/userSchema')

async function registerHostel(req,res){
    if(getLogin(req).role != 'admin'){
        return res.redirect('/common-login')
    }
    if(!req.body.hostelname || !req.body.hostelemail || !req.body.hostelpassword){
        return res.send('Please fill in every field')
    }
    if(!req.body.rectorid){
        return res.send('Choose a rector')
    }

    // let hostelarr = JSON.parse(fs.readFileSync('database/hostels.json','utf-8'))
    let currhostel = await hostelSchema.findOne({ hostel_email: req.body.hostelemail })
    // let currhostel = hostelarr.find(function(hstl){
    //     return hstl.hostel_email == req.body.hostelemail
    // })

    if(currhostel != undefined){
        return res.send('This hostel is already registered')
    }else{
        let currrector = await userSchema.findOne({
            _id: req.body.rectorid,
            role: 'ractor'
        })
        if(currrector == undefined){
            return res.send('Choose a valid rector')
        }

        let hash = bcrypt.hashSync(req.body.hostelpassword,10)
        const newHostel = new hostelSchema({
            hostel_name : req.body.hostelname,
            hostel_email : req.body.hostelemail,
            hostel_password : hash,
            role : 'hostel',
            rector : currrector._id,
            rooms : [],
            complaints : [],
            leaves : [],
            notices : []
        })

        await newHostel.save()
        currrector.hostel_id = newHostel._id
        await currrector.save()
        // fs.writeFileSync('database/hostels.json',JSON.stringify(hostelarr),'utf-8')
        res.redirect('/superadminpage')
    }
}

module.exports = registerHostel
