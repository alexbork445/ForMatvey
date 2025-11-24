const express = require('express');
const router = express.Router();
const db = require('../models');
const auth = require('../middleware/auth');
const admin = require('../middleware/admin');
router.get('/', async (req,res)=>{ const rows = await db.Category.findAll(); res.json(rows); });
router.post('/', auth, admin, async (req,res)=>{ const c = await db.Category.create({ name: req.body.name }); res.status(201).json({ id: c.id }); });
module.exports = router;
