const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const { secret, cookieName, cookieOptions, maxAgeSeconds } = require('../../config/auth');
const userStore = require('../../lib/userStore');
const formFields = require('../../lib/formFields');

function postLogin(role) {
    return (req, res) => {
        const { name, email, password } = formFields(req.body);
        const fail = (status, error) => res.status(status).render(`${role}/login`, { error, values: { name, email } });

        if (!name || !email || !password) return fail(400, 'Please fill in every field.');

        // The same message for every mismatch, so the page does not reveal who is registered.
        const user = userStore.findByEmail(email);
        const matches = user
            && user.role === role
            && user.name.toLowerCase() === name.toLowerCase()
            && bcrypt.compareSync(password, user.password);
        if (!matches) return fail(401, 'Wrong email, name or password.');

        const token = jwt.sign({ id: user.id }, secret, { expiresIn: maxAgeSeconds });
        res.cookie(cookieName, token, { ...cookieOptions, maxAge: maxAgeSeconds * 1000 });
        res.redirect('/home');
    };
}

module.exports = postLogin;
