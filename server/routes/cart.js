const express = require('express');
const router = express.Router();
const db = require('../models');
const auth = require('../middleware/auth');
router.post('/add', auth, async (req,res)=>{
  const userId = req.user.id;
  const { product_id, quantity } = req.body;
  if(!product_id) return res.status(400).json({ error: 'product_id required' });
  const q = quantity && Number(quantity) > 0 ? Number(quantity) : 1;
  const item = await db.CartItem.create({ userId: userId, productId: product_id, quantity: q });
  res.status(201).json({ id: item.id });
});
router.get('/my', auth, async (req,res)=>{
  const userId = req.user.id;
  const items = await db.CartItem.findAll({ where: { userId }, include: db.Product });
  res.json(items.map(i=>({ id: i.id, quantity: i.quantity, product: i.Product })));
});
router.delete('/:id', auth, async (req,res)=>{
  const userId = req.user.id;
  const item = await db.CartItem.findOne({ where: { id: req.params.id, userId } });
  if(!item) return res.status(404).json({ error: 'Not found' });
  await item.destroy();
  res.status(204).send();
});
module.exports = router;
