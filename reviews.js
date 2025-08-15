const mongoose = require('mongoose');
module.exports = mongoose.model('Review', new mongoose.Schema({
  productId: String,
  userId: String,
  rating: Number,
  text: String,
  prevHash: String,
  hash: String,
  createdAt: { type: Date, default: Date.now }
}));
