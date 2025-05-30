const mongoose = require('mongoose');

const teacherSchema = new mongoose.Schema({
  teacherId: {
    type: String,
    required: true,
    unique: true
  },
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    unique: true,
    sparse: true, // Allows multiple teachers without emails
    lowercase: true,
    trim: true
  },
  imageUrl: {
    type: String
  },
  role: {
    type: String,
    default: 'teacher',
    enum: ['teacher'], // only allowed value
  },
  phone: {
    type: String,
  },
  department: {
    type: String,
  },
  subjects: [{
    type: String
  }],
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Teacher', teacherSchema);
