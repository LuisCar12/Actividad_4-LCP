const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/users');
const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../../.env') });

const router = express.Router();

// REGISTER
// REGISTER
router.post('/register', async (req, res) => {
  const { name, email, password, age, role } = req.body; // Agregamos role 

  // ... (tu lógica de validación)

  const user = await User.create({
    name,
    email,
    password: hash,
    age,
    role: role || 'user' // Asignamos el rol enviado o por defecto 'user' [cite: 97, 125]
  });

  // Firma igual que en el login 
  const token = jwt.sign(
    { id: user._id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN }
  );

  res.status(201).json({ token, role: user.role });
});

// LOGIN
router.post('/login', async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });
  if (!user) {
    return res.status(401).json({ message: 'Credenciales inválidas' }); 
  }

  const ok = await bcrypt.compare(password, user.password);
  if (!ok) {
    return res.status(401).json({ message: 'Credenciales inválidas' });
  }

  const token = jwt.sign(
    { id: user._id, role: user.role }, 
    process.env.JWT_SECRET, 
    { expiresIn: process.env.JWT_EXPIRES_IN } 
  );

  res.json({ 
    token: token, 
    role: user.role 
  });
});

module.exports = router;
