const express = require('express');
const router = express.Router();
const db = require('../db');

// Q9 — Category Revenue
router.get('/revenue', async (req, res) => {
  const [rows] = await db.query(`
    SELECT
      c.category_name,
      COUNT(DISTINCT b.brand_id)   AS brands_count,
      COUNT(DISTINCT p.product_id) AS products_count,
      ROUND(SUM(od.subtotal), 2)   AS total_revenue
    FROM Categories c
    JOIN Brands b        ON c.category_id  = b.category_id
    JOIN Products p      ON b.brand_id     = p.brand_id
    JOIN Order_Details od ON p.product_id  = od.product_id
    JOIN Orders o        ON od.order_id    = o.order_id
    WHERE o.order_status = 'Delivered'
    GROUP BY c.category_id, c.category_name
    ORDER BY total_revenue DESC
  `);
  res.json(rows);
});

// Q10 — Category Units Sold
router.get('/units', async (req, res) => {
  const [rows] = await db.query(`
    SELECT
      c.category_name,
      SUM(od.quantity)             AS total_units_sold,
      ROUND(AVG(p.price), 2)       AS avg_price_point,
      ROUND(SUM(od.subtotal), 2)   AS total_revenue
    FROM Categories c
    JOIN Brands b        ON c.category_id  = b.category_id
    JOIN Products p      ON b.brand_id     = p.brand_id
    JOIN Order_Details od ON p.product_id  = od.product_id
    JOIN Orders o        ON od.order_id    = o.order_id
    WHERE o.order_status = 'Delivered'
    GROUP BY c.category_id, c.category_name
    ORDER BY total_units_sold DESC
  `);
  res.json(rows);
});

module.exports = router;