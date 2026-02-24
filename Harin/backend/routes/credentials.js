const express = require('express');
const router = express.Router();
const { ethers } = require('ethers');
const Credential = require('../models/Credential');
const { buildPoseidon } = require('circomlibjs');

/**
 * Issue a new credential
 * POST /api/credentials/issue
 */
router.post('/issue', async (req, res) => {
  try {
    const {
      studentId,
      institutionId,
      degree,
      major,
      gpa,
      graduationYear,
      studentName,
      studentEmail
    } = req.body;

    // Generate random salt for privacy
    const salt = ethers.hexlify(ethers.randomBytes(32));

    // Build Poseidon hash
    const poseidon = await buildPoseidon();
    
    // Create credential hash using Poseidon
    const F = poseidon.F;
    const hash = poseidon([
      BigInt(studentId),
      BigInt(degree),
      BigInt(major),
      BigInt(Math.floor(gpa * 100)),
      BigInt(graduationYear),
      BigInt(salt)
    ]);
    
    const credentialHash = '0x' + F.toString(hash, 16);

    // Save credential to database
    const credential = new Credential({
      studentId,
      institutionId,
      credentialHash,
      encryptedData: {
        degree,
        major,
        gpa,
        graduationYear,
        studentName,
        studentEmail
      },
      salt,
      status: 'pending'
    });

    await credential.save();

    // TODO: Call smart contract to issue credential on-chain
    // This would involve connecting to the blockchain and calling
    // CredentialRegistry.issueCredential()

    res.status(201).json({
      success: true,
      credential: {
        id: credential._id,
        credentialHash,
        status: credential.status
      },
      message: 'Credential created successfully'
    });

  } catch (error) {
    console.error('Credential issuance error:', error);
    res.status(500).json({ 
      error: 'Failed to issue credential',
      message: error.message 
    });
  }
});

/**
 * Get credentials for a student
 * GET /api/credentials/student/:studentId
 */
router.get('/student/:studentId', async (req, res) => {
  try {
    const credentials = await Credential.find({ 
      studentId: req.params.studentId 
    }).populate('institutionId', 'name logo');

    res.json({
      success: true,
      count: credentials.length,
      credentials
    });

  } catch (error) {
    console.error('Error fetching credentials:', error);
    res.status(500).json({ 
      error: 'Failed to fetch credentials',
      message: error.message 
    });
  }
});

/**
 * Get credential details by ID
 * GET /api/credentials/:id
 */
router.get('/:id', async (req, res) => {
  try {
    const credential = await Credential.findById(req.params.id)
      .populate('institutionId', 'name logo website');

    if (!credential) {
      return res.status(404).json({ error: 'Credential not found' });
    }

    res.json({
      success: true,
      credential
    });

  } catch (error) {
    console.error('Error fetching credential:', error);
    res.status(500).json({ 
      error: 'Failed to fetch credential',
      message: error.message 
    });
  }
});

/**
 * Revoke a credential
 * POST /api/credentials/:id/revoke
 */
router.post('/:id/revoke', async (req, res) => {
  try {
    const { reason } = req.body;

    const credential = await Credential.findById(req.params.id);
    if (!credential) {
      return res.status(404).json({ error: 'Credential not found' });
    }

    credential.status = 'revoked';
    credential.revokedAt = new Date();
    credential.revocationReason = reason;

    await credential.save();

    // TODO: Call smart contract to revoke credential on-chain

    res.json({
      success: true,
      message: 'Credential revoked successfully'
    });

  } catch (error) {
    console.error('Revocation error:', error);
    res.status(500).json({ 
      error: 'Failed to revoke credential',
      message: error.message 
    });
  }
});

module.exports = router;
