const express = require('express');
const connectDB = require('../../db/mongo_client');
const router = express.Router();

router.get('/reviews', async (req, res) => {
  console.log('GET /reviews API is being hit...');
  try {
    const { productCollection } = await connectDB();

    // Optional ?limit= (1-20, default 10) controls how many
    // product reviews are returned.
    const limit = Math.min(
      Math.max(parseInt(req.query.limit, 10) || 10, 1),
      20
    );

    // Step 1: Find products with at least one review.
    // 'reviews.0' also matches only when reviews is a non-empty
    // array, so products without a reviews field cannot error.
    const products = await productCollection
      .find(
        { 'reviews.0': { $exists: true } },
        { projection: { _id: 1, name: 1, reviews: 1 } }
      )
      .toArray();

    // Step 2: Shuffle the products
    const shuffledProducts = products.sort(() => 0.5 - Math.random());

    // Step 3: Pick up to `limit` products and return one random review from each
    const result = shuffledProducts.slice(0, limit).map(product => {
      const randomReview = product.reviews[Math.floor(Math.random() * product.reviews.length)];
      return {
        _id: product._id,
        name: product.name,
        review: randomReview
      };
    });

    return res.status(200).json(result);
  } catch (error) {
    console.error('Error in /reviews:', error);
    return res.status(500).send('Server Error...');
  }
});

module.exports = router;
