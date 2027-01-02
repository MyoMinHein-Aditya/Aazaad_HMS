const mongoose = require('mongoose')

const hostelSchema = new mongoose.Schema({
    hostel_name: String,
    hostel_email: String,
    hostel_password: String,
    role: String,
    rector: {
        type: mongoose.Types.ObjectId,
        ref: 'User'
    }
})

const Hostel = mongoose.model('Hostel', hostelSchema)

module.exports = Hostel