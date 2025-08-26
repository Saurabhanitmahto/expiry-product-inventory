const mongoose = require('mongoose');
require('dotenv').config();
const Product = require('../models/Product');

mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    console.log('MongoDB connected for seeding');

    const products = [
      {
        product_id: 'P001',
        name: 'Milk',
        category: 'Dairy',
        shelf_id: 'S01',
        quantity: 10,
        expiry_date: new Date('2025-07-09'),
        reorderThreshold: 15,
      },
      {
        product_id: 'P002',
        name: 'Eggs',
        category: 'Poultry',
        shelf_id: 'S02',
        quantity: 5,
        expiry_date: new Date('2025-07-13'),
        reorderThreshold: 10,
      }
    ];

    await Product.deleteMany({});
    await Product.insertMany(products);
    console.log('Seeding complete!');
    process.exit();
  })
  .catch(err => {
    console.error('Seeding error:', err);
    process.exit(1);
  });