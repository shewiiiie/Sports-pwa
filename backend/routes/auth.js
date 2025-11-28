const express = require('express');
const router = express.Router();
const passport = require('passport');
const jwt = require('jsonwebtoken');
const mongoose = require('mongoose');
const User = require('../models/User');


router.post('/register', async (req, res) => {
  try {
    const { username, email, password, displayName } = req.body;
    
    if (!email || !password || !displayName) {
      return res.status(400).json({ error: 'Email, password, and display name are required' });
    }
    

    if (mongoose.connection.readyState !== 1) {
      return res.status(503).json({ error: 'Database connection not available. Please try again later.' });
    }
    
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ error: 'User already exists' });
    }
    
    const user = await User.create({
      username,
      email,
      password,
      displayName
    });

    req.logIn(user, (err) => {
      if (err) return res.status(500).json({ error: err.message });

      const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET || 'sports-pwa-secret', {
        expiresIn: '7d'
      });

      res.status(201).json({
        message: 'User created successfully',
        token,
        user: {
          id: user._id,
          email: user.email,
          displayName: user.displayName,
          avatar: user.avatar
        }
      });
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


router.post('/login', (req, res, next) => {
  passport.authenticate('local', (err, user, info) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!user) return res.status(401).json({ error: info.message });
    
    req.logIn(user, (err) => {
      if (err) return res.status(500).json({ error: err.message });
      
      const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET || 'sports-pwa-secret', {
        expiresIn: '7d'
      });
      
      res.json({
        message: 'Login successful',
        token,
        user: {
          id: user._id,
          email: user.email,
          displayName: user.displayName,
          avatar: user.avatar
        }
      });
    });
  })(req, res, next);
});



router.get('/google', passport.authenticate('google', { scope: ['profile', 'email'] }));

router.get('/google/callback', passport.authenticate('google', { failureRedirect: '/login', session: false }), (req, res) => {
  const token = jwt.sign({ userId: req.user._id }, process.env.JWT_SECRET, {
    expiresIn: '1d',
  });
  res.redirect(`${process.env.FRONTEND_URL}/auth/callback?token=${token}`);
});


router.get('/me', async (req, res) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) {
      return res.status(401).json({ error: 'No token provided' });
    }
    
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'sports-pwa-secret');
    const user = await User.findById(decoded.userId);
    
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    
    res.json({
      user: {
        id: user._id,
        email: user.email,
        displayName: user.displayName,
        avatar: user.avatar
      }
    });
  } catch (error) {
    res.status(401).json({ error: 'Invalid token' });
  }
});


router.post('/logout', (req, res) => {
  req.logout((err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: 'Logout successful' });
  });
});

module.exports = router;
