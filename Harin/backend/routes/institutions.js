const express = require('express');
const router = express.Router();
const Institution = require('../models/Institution');

/**
 * Register new institution
 * POST /api/institutions/register
 */
router.post('/register', async (req, res) => {
  try {
    const { name, email, password, walletAddress, description, website } = req.body;

    const institution = new Institution({
      name,
      email,
      password,
      walletAddress,
      description,
      website
    });

    await institution.save();

    res.status(201).json({
      success: true,
      institution: {
        id: institution._id,
        name: institution.name,
        walletAddress: institution.walletAddress
      },
      message: 'Institution registered successfully'
    });

  } catch (error) {
    console.error('Institution registration error:', error);
    res.status(500).json({ 
      error: 'Registration failed',
      message: error.message 
    });
  }
});

/**
 * Get all institutions
 * GET /api/institutions
 */
router.get('/', async (req, res) => {
  try {
    const institutions = await Institution.find({ isVerified: true })
      .select('-password')
      .sort({ name: 1 });

    res.json({
      success: true,
      count: institutions.length,
      institutions
    });

  } catch (error) {
    console.error('Error fetching institutions:', error);
    res.status(500).json({ 
      error: 'Failed to fetch institutions',
      message: error.message 
    });
  }
});

/**
 * Get institution by ID
 * GET /api/institutions/:id
 */
router.get('/:id', async (req, res) => {
  try {
    const institution = await Institution.findById(req.params.id).select('-password');

    if (!institution) {
      return res.status(404).json({ error: 'Institution not found' });
    }

    res.json({
      success: true,
      institution
    });

  } catch (error) {
    console.error('Error fetching institution:', error);
    res.status(500).json({ 
      error: 'Failed to fetch institution',
      message: error.message 
    });
  }
});

module.exports = router;
