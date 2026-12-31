const crypto = require('crypto')

// Set JWT_SECRET to keep logins valid across restarts
const chabi = process.env.JWT_SECRET || crypto.randomBytes(32).toString('hex')

module.exports = chabi
