// backend/models/Product.js

const mongoose = require('mongoose');

const ProductSchema = new mongoose.Schema({
    product_id: String,
    name: String,
    category: String,
    shelf_id: String,
    expiry_date: Date,
    quantity: Number,
    reorder_level: Number
});

module.exports = mongoose.model('Product', ProductSchema);
