const path = require('path');
const express = require('express');
const cookieParser = require('cookie-parser');
const roles = require('./config/roles');
const { cookieName, cookieOptions } = require('./config/auth');
const userStore = require('./lib/userStore');
const { currentUser, requireLogin, requireRole } = require('./middleware/auth');
const postLogin = require('./controllers/LoginRegister/postLogin');
const postRegister = require('./controllers/LoginRegister/postRegister');

const server = express();
const port = process.env.PORT || 3000;

// Middleware

server.use(express.urlencoded({ extended: false, limit: '100kb' }));
server.use(cookieParser());
server.set('view engine', 'ejs');
server.set('views');

// Routes

server.get('/', (req, res) => res.redirect('/home'));

server.get('/home', requireLogin, (req, res) => {
    res.render('home', { roles });
});

server.get('/admin', requireRole('superadmin'), (req, res) => {
    res.render('adminPanel');
});

for (const page of ['login', 'register']) {
    server.get(`/${page}`, (req, res) => {
        if (page === 'login' && currentUser(req)) return res.redirect('/home');
        res.render(page);
    });
}

server.use('/register/superadmin', (req, res, next) => {
    if (userStore.hasRole('superadmin')) {
        return res.status(403).send('A SuperAdmin is already registered. <a href="/login/superadmin">Log in</a>');
    }
    next();
});

for (const role of Object.keys(roles)) {
    server.get(`/login/${role}`, (req, res) => res.render(`${role}/login`, { error: null, values: {} }));
    server.get(`/register/${role}`, (req, res) => res.render(`${role}/register`, { error: null, values: {} }));
    server.post(`/login/${role}`, postLogin(role));
    server.post(`/register/${role}`, postRegister(role));
}

server.post('/logout', (req, res) => {
    res.clearCookie(cookieName, cookieOptions);
    res.redirect('/login');
});

// Port
server.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});
