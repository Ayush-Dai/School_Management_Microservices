const mongoose = require('mongoose');

const adminSchema = new mongoose.Schema({
  adminId: {
    type: String,
    required: true,
    unique: true
  },
  imageUrl: {
    type: String
  },
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    unique: true,
    sparse: true,
    lowercase: true,
    trim: true
  },
  role: {
    type: String,
    default: 'admin',
    enum: ['admin'], // only allowed value
  },
  phone: {
    type: String,
  },
  permissions: [{
    type: String  // e.g., 'manage_users', 'assign_roles', 'edit_settings'
  }],
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Admin', adminSchema);
