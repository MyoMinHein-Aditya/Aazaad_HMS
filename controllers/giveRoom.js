const fs = require('fs')
const getLogin = require('./getLogin')

function giveRoom(req,res){
    let login = getLogin(req)
    let userarr = JSON.parse(fs.readFileSync('database/users.json','utf-8'))
    let curruser = userarr.find(function(usr){
        return usr.user_email == login.email
    })
    if(login.role != 'ractor' || curruser == undefined){
        return res.redirect('/common-login')
    }

    let hostelarr = JSON.parse(fs.readFileSync('database/hostels.json','utf-8'))
    let currhostel = hostelarr.find(function(hstl){
        return hstl.hostel_id == curruser.hostel_id
    })
    let student = userarr.find(function(usr){
        return usr.user_id == req.body.studentid && usr.hostel_id == curruser.hostel_id && usr.role == 'student'
    })
    let room = currhostel.rooms.find(function(rm){
        return rm.room_no == req.body.roomno
    })

    if(student != undefined && req.body.roomno == 'none'){
        student.room_no = ''
        fs.writeFileSync('database/users.json',JSON.stringify(userarr),'utf-8')
        return res.redirect('/ractoradminpage')
    }

    if(student == undefined || room == undefined){
        return res.send('Choose a student and a room')
    }

    let roomstudents = userarr.filter(function(usr){
        return usr.hostel_id == curruser.hostel_id && usr.room_no == room.room_no && usr.user_id != student.user_id
    })

    if(roomstudents.length >= room.capacity){
        res.send('This room is full')
    }else{
        student.room_no = room.room_no
        fs.writeFileSync('database/users.json',JSON.stringify(userarr),'utf-8')
        res.redirect('/ractoradminpage')
    }
}

module.exports = giveRoom
