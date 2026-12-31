const jwt = require('jsonwebtoken')
const chabi = require('../chabi')

function getLogin(req){
    if(req.cookies.jwttoken == undefined){
        return {}
    }
    return jwt.verify(req.cookies.jwttoken, chabi)
}

module.exports = getLogin
