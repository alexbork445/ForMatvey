const express = require('express');
const router = express.Router();

const db = require('../models');
const auth = require('../middleware/auth');
const admin = require('../middleware/admin');

// ---------------------------
// GET ALL
// ---------------------------
router.get('/', async (req, res) => {
  const rows = await db.Product.findAll({
    include: db.Category,
    order: [['createdAt', 'DESC']]
  });
  res.json(rows);
});

// ---------------------------
// GET ONE
// ---------------------------
router.get('/:id', async (req, res) => {
  const row = await db.Product.findByPk(req.params.id, {
    include: db.Category
  });

  if (!row) return res.status(404).json({ error: "Not found" });

  res.json(row);
});

// ---------------------------
// CREATE
// ---------------------------
router.post('/', auth, admin, async (req, res) => {
  const { title, description, price, categoryId, width, length, height } = req.body;

  if (!title || !price) {
    return res.status(400).json({ error: "Missing fields" });
  }

  const p = await db.Product.create({
    title,
    description,
    price,
    categoryId,
    width,
    length,
    height
  });

  return res.status(201).json(p);
});

// ---------------------------
// UPDATE (PUT = полная замена)
// ---------------------------
router.put('/:id', auth, admin, async (req, res) => {
  const p = await db.Product.findByPk(req.params.id);
  if (!p) return res.status(404).json({ error: 'Not found' });

  await p.update(req.body);

  // возвращаем ОБНОВЛЕННЫЙ продукт
  const updated = await db.Product.findByPk(req.params.id, { include: db.Category });

  res.json(updated);
});

// ---------------------------
// UPDATE (PATCH = частичное обновление)
// ---------------------------
router.patch('/:id', auth, admin, async (req, res) => {
  const p = await db.Product.findByPk(req.params.id);
  if (!p) return res.status(404).json({ error: "Not found" });

  await p.update(req.body);

  return res.json({ message: "Patched", product: p });
});

// ---------------------------
// DELETE
// ---------------------------
router.delete('/:id', auth, admin, async (req, res) => {
  const p = await db.Product.findByPk(req.params.id);
  if (!p) return res.status(404).json({ error: "Not found" });

  await p.destroy();

  return res.status(204).send();
});

module.exports = router;

