const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    unique: true
  },
  password: {
    type: String,
    required: true
  },
  role: {
    type: String,
    enum: ['student', 'institution', 'verifier'],
    required: true
  },
  walletAddress: {
    type: String,
    unique: true,
    sparse: true
  },
  profile: {
    firstName: String,
    lastName: String,
    avatar: String
  },
  // Student specific
  studentId: {
    type: String,
    unique: true,
    sparse: true
  },
  // Institution reference
  institutionId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Institution'
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('User', userSchema);
