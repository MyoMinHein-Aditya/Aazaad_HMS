const crypto = require('crypto');

let secret = process.env.JWT_SECRET;
if (!secret) {
    secret = crypto.randomBytes(32).toString('hex');
    console.warn('JWT_SECRET is not set: using a random one, so everyone is logged out on restart.');
}

module.exports = {
    secret,
    cookieName: 'jwttoken',
    cookieOptions: { httpOnly: true, sameSite: 'lax' },
    maxAgeSeconds: 60 * 60
};
