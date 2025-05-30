const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
    studentId: {
        type: String,
        required: true,
        unique: true,
    },
   imageUrl: {
    type: String
  },
    name: {
        type: String,
        required: true,
    },
    rollNo: {
        type: String,

    },
    role: {
        type: String,
        default: 'student',
        enum: ['student'], // only allowed value
    },
    email: {
        type: String,
        unique: true,
        sparse: true,       // Allows multiple null emails
    },
    dateOfBirth: {
        type: Date,
    },
    gender: {
        type: String,
        enum: ['Male', 'Female', 'Other'],
    },
    className: {  
        type: String
    },
    section: {
        type: String,
    },
    address: {
        type: String,
    },
    phone: {
        type: String,
    }
}, { timestamps: true });
module.exports = mongoose.model('Student', studentSchema);
