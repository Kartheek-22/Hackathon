const mongoose = require('mongoose');

const credentialSchema = new mongoose.Schema({
  studentId: {
    type: String,
    required: true,
    index: true
  },
  institutionId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Institution',
    required: true
  },
  credentialHash: {
    type: String,
    required: true,
    unique: true,
    index: true
  },
  // Private data (encrypted)
  encryptedData: {
    degree: String,
    major: String,
    gpa: Number,
    graduationYear: Number,
    studentName: String,
    studentEmail: String
  },
  // ZK proof metadata
  salt: {
    type: String,
    required: true
  },
  // Blockchain data
  blockchainTxHash: {
    type: String,
    index: true
  },
  onChainCredentialHash: {
    type: String
  },
  // Status
  status: {
    type: String,
    enum: ['pending', 'issued', 'revoked'],
    default: 'pending'
  },
  issuedAt: {
    type: Date
  },
  revokedAt: {
    type: Date
  },
  revocationReason: {
    type: String
  }
}, {
  timestamps: true
});

// Index for efficient queries
credentialSchema.index({ studentId: 1, institutionId: 1 });
credentialSchema.index({ credentialHash: 1 });

module.exports = mongoose.model('Credential', credentialSchema);
