const jwt = require('jsonwebtoken');
const { secret, cookieName } = require('../config/auth');
const userStore = require('../lib/userStore');

function currentUser(req) {
    const token = req.cookies[cookieName];
    if (!token) return undefined;
    try {
        return userStore.findById(jwt.verify(token, secret).id);
    } catch (error) {
        if (error instanceof jwt.JsonWebTokenError) return undefined;
        throw error;
    }
}

function requireLogin(req, res, next) {
    const user = currentUser(req);
    if (!user) return res.redirect('/login');
    res.locals.user = user;
    next();
}

function requireRole(role) {
    return [requireLogin, (req, res, next) => {
        if (res.locals.user.role !== role) return res.status(403).send('You are not allowed to open this page.');
        next();
    }];
}

module.exports = { currentUser, requireLogin, requireRole };
