const fs = require('fs')
const getLogin = require('./getLogin')

function deleteRoom(req,res){
    let login = getLogin(req)
    let hostelarr = JSON.parse(fs.readFileSync('database/hostels.json','utf-8'))
    let currhostel = hostelarr.find(function(hstl){
        return hstl.hostel_email == login.email
    })
    if(login.role != 'hostel' || currhostel == undefined){
        return res.redirect('/common-login')
    }

    let userarr = JSON.parse(fs.readFileSync('database/users.json','utf-8'))
    let roomstudent = userarr.find(function(usr){
        return usr.hostel_id == currhostel.hostel_id && usr.room_no == req.body.roomno
    })

    if(roomstudent != undefined){
        res.send('Students are living in this room')
    }else{
        currhostel.rooms = currhostel.rooms.filter(function(room){
            return room.room_no != req.body.roomno
        })
        fs.writeFileSync('database/hostels.json',JSON.stringify(hostelarr),'utf-8')
        res.redirect('/hosteladminpage')
    }
}

module.exports = deleteRoom
