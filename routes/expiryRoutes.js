// backend/routes/expiryRoutes.js

const express = require('express');
const router = express.Router();
const Product = require('../../expiry-inventory-dashboard/models/Product');

// GET /api/expiry-alerts?days=7
router.get('/expiry-alerts', async (req, res) => {
    try {
        const days = parseInt(req.query.days) || 7;
        const today = new Date();
        const endDate = new Date();
        endDate.setDate(today.getDate() + days);

        const expiringSoon = await Product.find({
            expiry_date: { $gte: today, $lte: endDate }
        });

        res.json({ success: true, data: expiringSoon });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, error: 'Server error' });
    }
});

// GET /api/reorder-suggestions
router.get('/reorder-suggestions', async (req, res) => {
    try {
        const reorderItems = await Product.find({
            $expr: { $lte: ["$quantity", "$reorder_level"] }
        });

        res.json({ success: true, data: reorderItems });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, error: 'Server error' });
    }
});

// POST /api/add-product
router.post('/add-product', async (req, res) => {
  try {
    const newProduct = new Product(req.body);
    await newProduct.save();
    res.json({ success: true, data: newProduct });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, error: 'Server error' });
  }
});

// PUT /api/products/:id
// PUT /api/update-product/:id
router.put('/update-product/:id', async (req, res) => {
  try {
    const updatedProduct = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json({ success: true, data: updatedProduct });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, error: 'Server error' });
  }
});


// DELETE /api/products/:id
router.delete('/products/:id', async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Product deleted' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, error: 'Server error' });
  }
});


module.exports = router;
