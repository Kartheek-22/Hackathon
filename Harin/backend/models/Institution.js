const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const institutionSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  password: {
    type: String,
    required: true
  },
  walletAddress: {
    type: String,
    required: true,
    unique: true
  },
  description: {
    type: String
  },
  website: {
    type: String
  },
  logo: {
    type: String
  },
  // Verification status
  isVerified: {
    type: Boolean,
    default: false
  },
  verificationDocuments: [{
    type: String
  }],
  // Blockchain registration
  registeredOnChain: {
    type: Boolean,
    default: false
  },
  registrationTxHash: {
    type: String
  },
  // Statistics
  credentialsIssued: {
    type: Number,
    default: 0
  },
  credentialsRevoked: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

// Hash password before saving
institutionSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// Method to compare password
institutionSchema.methods.comparePassword = async function(candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

module.exports = mongoose.model('Institution', institutionSchema);
