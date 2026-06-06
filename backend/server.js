const express = require('express');
const cors = require('cors');
require('dotenv').config();

const revenueRoutes   = require('./routes/revenue');
const productRoutes   = require('./routes/products');
const brandRoutes     = require('./routes/brands');
const categoryRoutes  = require('./routes/categories');
const customerRoutes  = require('./routes/customers');
const marketRoutes    = require('./routes/marketgap');
const growthRoutes    = require('./routes/growth');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/revenue',    revenueRoutes);
app.use('/api/products',   productRoutes);
app.use('/api/brands',     brandRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/customers',  customerRoutes);
app.use('/api/market',     marketRoutes);
app.use('/api/growth',     growthRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});