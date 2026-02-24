const express = require('express');
const router = express.Router();
const snarkjs = require('snarkjs');
const { buildPoseidon } = require('circomlibjs');
const Credential = require('../models/Credential');

/**
 * Generate ZK proof for credential verification
 * POST /api/proofs/generate
 */
router.post('/generate', async (req, res) => {
  try {
    const { credentialId, proofType } = req.body;

    // Fetch credential
    const credential = await Credential.findById(credentialId);
    if (!credential) {
      return res.status(404).json({ error: 'Credential not found' });
    }

    // Build Poseidon hash function
    const poseidon = await buildPoseidon();

    // Prepare inputs for the circuit
    const inputs = {
      institutionId: credential.institutionId.toString(),
      credentialHash: credential.credentialHash,
      studentId: credential.studentId,
      degree: credential.encryptedData.degree,
      major: credential.encryptedData.major,
      gpa: Math.floor(credential.encryptedData.gpa * 100), // Convert to integer
      graduationYear: credential.encryptedData.graduationYear,
      salt: credential.salt
    };

    // Generate the proof
    const { proof, publicSignals } = await snarkjs.groth16.fullProve(
      inputs,
      '../circuits/build/credential_js/credential.wasm',
      '../circuits/build/credential_final.zkey'
    );

    // Format proof for smart contract
    const formattedProof = {
      a: [proof.pi_a[0], proof.pi_a[1]],
      b: [[proof.pi_b[0][1], proof.pi_b[0][0]], [proof.pi_b[1][1], proof.pi_b[1][0]]],
      c: [proof.pi_c[0], proof.pi_c[1]],
      publicSignals: publicSignals
    };

    res.json({
      success: true,
      proof: formattedProof,
      credentialHash: credential.credentialHash
    });

  } catch (error) {
    console.error('Proof generation error:', error);
    res.status(500).json({ 
      error: 'Failed to generate proof',
      message: error.message 
    });
  }
});

/**
 * Generate selective disclosure proof
 * POST /api/proofs/selective
 */
router.post('/selective', async (req, res) => {
  try {
    const { credentialId, minGPA } = req.body;

    const credential = await Credential.findById(credentialId);
    if (!credential) {
      return res.status(404).json({ error: 'Credential not found' });
    }

    const inputs = {
      credentialHash: credential.credentialHash,
      minGPA: Math.floor(minGPA * 100),
      studentId: credential.studentId,
      degree: credential.encryptedData.degree,
      major: credential.encryptedData.major,
      actualGPA: Math.floor(credential.encryptedData.gpa * 100),
      graduationYear: credential.encryptedData.graduationYear,
      salt: credential.salt
    };

    const { proof, publicSignals } = await snarkjs.groth16.fullProve(
      inputs,
      '../circuits/build/selective_disclosure_js/selective_disclosure.wasm',
      '../circuits/build/selective_final.zkey'
    );

    const formattedProof = {
      a: [proof.pi_a[0], proof.pi_a[1]],
      b: [[proof.pi_b[0][1], proof.pi_b[0][0]], [proof.pi_b[1][1], proof.pi_b[1][0]]],
      c: [proof.pi_c[0], proof.pi_c[1]],
      publicSignals: publicSignals
    };

    res.json({
      success: true,
      proof: formattedProof,
      proofType: 'selective_disclosure',
      message: `Proof generated: GPA >= ${minGPA}`
    });

  } catch (error) {
    console.error('Selective disclosure error:', error);
    res.status(500).json({ 
      error: 'Failed to generate selective disclosure proof',
      message: error.message 
    });
  }
});

/**
 * Verify a ZK proof locally (without blockchain)
 * POST /api/proofs/verify
 */
router.post('/verify', async (req, res) => {
  try {
    const { proof, publicSignals, proofType = 'credential' } = req.body;

    const vKeyPath = proofType === 'selective' 
      ? '../circuits/build/selective_verification_key.json'
      : '../circuits/build/verification_key.json';

    const vKey = require(vKeyPath);

    const isValid = await snarkjs.groth16.verify(
      vKey,
      publicSignals,
      proof
    );

    res.json({
      success: true,
      isValid,
      message: isValid ? 'Proof is valid' : 'Proof verification failed'
    });

  } catch (error) {
    console.error('Proof verification error:', error);
    res.status(500).json({ 
      error: 'Failed to verify proof',
      message: error.message 
    });
  }
});

module.exports = router;
