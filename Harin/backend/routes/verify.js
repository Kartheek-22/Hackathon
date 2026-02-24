const express = require('express');
const router = express.Router();
const QRCode = require('qrcode');
const Credential = require('../models/Credential');

/**
 * Verify credential with QR code
 * POST /api/verify/qr
 */
router.post('/qr', async (req, res) => {
  try {
    const { credentialHash } = req.body;

    const credential = await Credential.findOne({ credentialHash })
      .populate('institutionId', 'name logo');

    if (!credential) {
      return res.status(404).json({ 
        success: false,
        error: 'Credential not found' 
      });
    }

    if (credential.status === 'revoked') {
      return res.json({
        success: false,
        isValid: false,
        message: 'Credential has been revoked',
        revokedAt: credential.revokedAt,
        reason: credential.revocationReason
      });
    }

    res.json({
      success: true,
      isValid: true,
      credential: {
        institution: credential.institutionId.name,
        issuedAt: credential.issuedAt,
        status: credential.status
      }
    });

  } catch (error) {
    console.error('Verification error:', error);
    res.status(500).json({ 
      error: 'Verification failed',
      message: error.message 
    });
  }
});

/**
 * Generate QR code for credential
 * POST /api/verify/generate-qr
 */
router.post('/generate-qr', async (req, res) => {
  try {
    const { credentialId } = req.body;

    const credential = await Credential.findById(credentialId);
    if (!credential) {
      return res.status(404).json({ error: 'Credential not found' });
    }

    const qrData = {
      credentialHash: credential.credentialHash,
      verifyUrl: `${process.env.FRONTEND_URL}/verify/${credential.credentialHash}`
    };

    const qrCode = await QRCode.toDataURL(JSON.stringify(qrData));

    res.json({
      success: true,
      qrCode
    });

  } catch (error) {
    console.error('QR generation error:', error);
    res.status(500).json({ 
      error: 'Failed to generate QR code',
      message: error.message 
    });
  }
});

module.exports = router;
