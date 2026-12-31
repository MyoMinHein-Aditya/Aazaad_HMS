function logout(req,res){
    res.clearCookie('jwttoken')
    res.redirect('/common-login')
}

module.exports = logout
