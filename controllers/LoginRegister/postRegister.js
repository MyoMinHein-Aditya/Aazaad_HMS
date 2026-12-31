const bcrypt = require('bcrypt');
const userStore = require('../../lib/userStore');
const formFields = require('../../lib/formFields');

function postRegister(role) {
    return (req, res) => {
        const { name, email, password } = formFields(req.body);
        const fail = (status, error) => res.status(status).render(`${role}/register`, { error, values: { name, email } });

        if (!name || !email || !password) return fail(400, 'Please fill in every field.');
        // bcrypt ignores everything after 72 bytes.
        if (Buffer.byteLength(password) > 72) return fail(400, 'Password is too long (72 characters at most).');
        if (userStore.findByEmail(email)) return fail(409, 'That email is already registered.');

        userStore.addUser({ role, name, email, password: bcrypt.hashSync(password, 10) });
        res.redirect(`/login/${role}`);
    };
}

module.exports = postRegister;
