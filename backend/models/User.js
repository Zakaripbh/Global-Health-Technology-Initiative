const mongoose = require('mongoose');

const ROLES = ['patient', 'doctor', 'hospital', 'admin', 'health_worker'];

const userSchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  passwordHash: { type: String, required: true },
  role: { type: String, enum: ROLES, required: true },
  isActive: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('User', userSchema);
module.exports.ROLES = ROLES;
