const fs = require('fs')
const getLogin = require('./getLogin')

function addRoom(req,res){
    let login = getLogin(req)
    let hostelarr = JSON.parse(fs.readFileSync('database/hostels.json','utf-8'))
    let currhostel = hostelarr.find(function(hstl){
        return hstl.hostel_email == login.email
    })
    if(login.role != 'hostel' || currhostel == undefined){
        return res.redirect('/common-login')
    }
    if(!req.body.roomno || req.body.roomno == 'none' || !(req.body.capacity >= 1)){
        return res.send('Enter a room number and a capacity of 1 or more')
    }

    let currroom = currhostel.rooms.find(function(room){
        return room.room_no == req.body.roomno
    })
    if(currroom != undefined){
        res.send('This room is already added')
    }else{
        currhostel.rooms.push({ room_no : req.body.roomno, capacity : Number(req.body.capacity) })
        fs.writeFileSync('database/hostels.json',JSON.stringify(hostelarr),'utf-8')
        res.redirect('/hosteladminpage')
    }
}

module.exports = addRoom
