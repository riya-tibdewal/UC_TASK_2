const express = require('express');
const jwt = require('jsonwebtoken');
const Clip = require('../models/Clip');
const User = require('../models/User');

const router = express.Router();

// Simple function to generate 8-char code (alphanumeric)
function generateCode(length = 8) {
  const chars = '0123456789abcdefghijklmnopqrstuvwxyz';
  let code = '';
  for(let i = 0; i < length; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return code;
}


const authMiddleware = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if(!authHeader) return res.status(401).json({ message: 'No auth header' });

  const token = authHeader.split(' ')[1];
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch {
    res.status(401).json({ message: 'Invalid token' });
  }
};

// Create clip
router.post('/', authMiddleware, async (req, res) => {
  const { content } = req.body;
  if(!content) return res.status(400).json({ message: 'Content required' });

  try {
    const code = generateCode(8);
    const expiresAt = new Date(Date.now() + 2 * 60 * 1000); // 2 mins from now

    const user = await User.findById(req.user.userId);
    if(!user) return res.status(401).json({ message: 'User not found' });

    const clip = new Clip({
      owner: user._id,
      content,
      code,
      expiresAt
    });

    await clip.save();
    res.json({ code, expiresAt });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// Retrieve clip
router.get('/:code', async (req, res) => {
  try {                                                                                                          
    const clip = await Clip.findOne({ code: req.params.code });
    if(!clip) return res.status(404).json({ message: 'Clip not found or expired' });

    if(clip.expiresAt < new Date()) {
      return res.status(410).json({ message: 'Clip expired' });
    }

    res.json({ content: clip.content, createdAt: clip.createdAt });
  } catch(err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
