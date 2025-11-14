const express = require('express');
const router = express.Router();
const { hashPassword } = require('../utils/hash');
const { isValidEmail, isStrongPassword, sanitizeName } = require('../utils/validators');
const jwt = require('jsonwebtoken');

// In-memory user store (for demo). In production use a DB.
const USERS = []; // { id, email, passwordHash, firstName, lastName, role }
let NEXT_ID = 1;

router.post('/register', async (req, res) => {
  try {
    const { email, password, firstName, lastName, role } = req.body;

    // Basic presence validation
    if (!email || !password || !firstName || !lastName) {
      return res.status(400).json({ error: 'All fields (email, password, firstName, lastName) are required.' });
    }

    // Validate email
    if (!isValidEmail(email)) {
      return res.status(400).json({ error: 'Invalid email format.' });
    }

    // Check password strength
    if (!isStrongPassword(password)) {
      return res.status(400).json({ error: 'Password must be at least 8 characters and include numbers and special characters.' });
    }

    // Ensure uniqueness
    const existing = USERS.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (existing) {
      return res.status(409).json({ error: 'Email already registered.' });
    }

    // sanitize names
    const fName = sanitizeName(firstName);
    const lName = sanitizeName(lastName);

    // Hash password
    const hashed = await hashPassword(password);

    const user = { id: NEXT_ID++, email: email.toLowerCase(), passwordHash: hashed, firstName: fName, lastName: lName, role: role || 'user' };
    USERS.push(user);

    // Generate JWT with id, email, role
    const token = jwt.sign({ id: user.id, email: user.email, role: user.role }, process.env.JWT_SECRET, { expiresIn: '24h' });

    // Set secure httpOnly cookie (secure should be true in production with HTTPS)
    res.cookie('authToken', token, { httpOnly: true, sameSite: 'strict', secure: false, maxAge: 24*60*60*1000 });

    // Return created user info (excluding password)
    const { passwordHash, ...userSafe } = user;
    return res.status(201).json({ message: 'User registered successfully', user: userSafe });

  } catch (err) {
    console.error('Registration error', err);
    return res.status(500).json({ error: 'Internal server error' });
  }
});

// Simple route to view users (for testing only) - DO NOT expose in production
router.get('/_users', (req, res) => {
  const safe = USERS.map(u => ({ id: u.id, email: u.email, firstName: u.firstName, lastName: u.lastName, role: u.role }));
  res.json(safe);
});

module.exports = router;
