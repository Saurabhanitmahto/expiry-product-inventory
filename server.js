// backend/server.js

const express = require('express');
const app = express();
const cors = require('cors');
const mongoose = require('mongoose');
require('dotenv').config();

// Import routes
const expiryRoutes = require('./routes/expiryRoutes');

// Middleware
app.use(cors());
app.use(express.json());


// Routes
app.use('/api', expiryRoutes);
app.get('/api/sau', (req, res) => {
  res.send('hello from teher');
});
app.get('/api/saurabh/:name', (req, res) => {
  res.send(`Hello ${req.params.name} from tether`);
});
// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)

.then(() => console.log('MongoDB connected'))
.catch(err => console.log('MongoDB connection error:', err));

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
