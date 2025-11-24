const express = require('express');
const router = express.Router();
const db = require('../models');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const JWT_SECRET = process.env.JWT_SECRET || 'secret_dev';
router.post('/register', async (req,res)=>{
  const {email,password,name} = req.body;
  if(!email||!password) return res.status(400).json({error:'Email and password required'});
  const hash = await bcrypt.hash(password,10);
  try{
    const user = await db.User.create({ email, passwordHash: hash, name, role: 'user' });
    const token = jwt.sign({ id: user.id, email: user.email, role: user.role }, JWT_SECRET, { expiresIn: '7d' });
    res.status(201).json({ token, role: user.role });
  }catch(e){
    if(e.name==='SequelizeUniqueConstraintError') return res.status(409).json({ error: 'User exists' });
    console.error(e); return res.status(500).json({ error: 'DB error' });
  }
});
router.post('/login', async (req,res)=>{
  const {email,password} = req.body;
  const user = await db.User.findOne({ where: { email } });
  if(!user) return res.status(401).json({ error: 'Invalid credentials' });
  const ok = await bcrypt.compare(password, user.passwordHash);
  if(!ok) return res.status(401).json({ error: 'Invalid credentials' });
  const token = jwt.sign({ id: user.id, email: user.email, role: user.role }, JWT_SECRET, { expiresIn: '7d' });
  res.json({ token, role: user.role });
});
module.exports = router;
