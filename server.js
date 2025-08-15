require('dotenv').config();
const express = require('express');
const helmet = require('helmet');
const mongoose = require('mongoose');
const Review = require('./models/Review');
const { hashReview } = require('./util/hash');

const app = express();
app.use(express.json(), helmet());
mongoose.connect(process.env.MONGO_URI);

app.post('/api/reviews', async (req, res) => {
  const last = await Review.findOne({ productId: req.body.productId }).sort({ createdAt: -1 });
  const draft = { ...req.body, prevHash: last?.hash || 'GENESIS', createdAt: new Date() };
  draft.hash = hashReview(draft);
  const saved = await Review.create(draft);
  res.json(saved);
});

app.get('/api/reviews/verify/:productId', async (req, res) => {
  const list = await Review.find({ productId: req.params.productId }).sort({ createdAt: 1 });
  let ok = true, prev = 'GENESIS';
  for (const r of list) {
    const h = hashReview({ ...r.toObject(), createdAt: r.createdAt }); 
    if (r.prevHash !== prev || r.hash !== h) { ok = false; break; }
    prev = r.hash;
  }
  res.json({ ok, count: list.length });
});

app.listen(3006, () => console.log('BuyerTrust :3006'));
