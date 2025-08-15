const crypto = require('crypto');
exports.hashReview = (r) => crypto.createHash('sha256')
  .update([r.productId, r.userId, r.rating, r.text, r.prevHash, r.createdAt?.toISOString()].join('|'))
  .digest('hex');
