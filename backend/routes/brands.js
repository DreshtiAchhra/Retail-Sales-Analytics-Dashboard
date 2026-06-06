const express = require('express');
const router = express.Router();
const db = require('../db');

// Q7 — Top Brands by Revenue
router.get('/revenue', async (req, res) => {
  const [rows] = await db.query(`
    SELECT
      b.brand_name, c.category_name,
      COUNT(DISTINCT p.product_id)  AS products_count,
      SUM(od.quantity)              AS total_units_sold,
      ROUND(SUM(od.subtotal), 2)    AS total_revenue,
      ROUND(AVG(p.price), 2)        AS avg_product_price
    FROM Brands b
    JOIN Categories c     ON b.category_id  = c.category_id
    JOIN Products p       ON b.brand_id     = p.brand_id
    JOIN Order_Details od ON p.product_id   = od.product_id
    JOIN Orders o         ON od.order_id    = o.order_id
    WHERE o.order_status = 'Delivered'
    GROUP BY b.brand_id, b.brand_name, c.category_name
    HAVING SUM(od.subtotal) > 0
    ORDER BY total_revenue DESC
  `);
  res.json(rows);
});

// Q8 — Brand-wise Units Sold
router.get('/units', async (req, res) => {
  const [rows] = await db.query(`
    SELECT
      b.brand_name, c.category_name,
      SUM(od.quantity)              AS total_units_sold,
      COUNT(DISTINCT o.order_id)    AS total_orders,
      ROUND(SUM(od.quantity) / COUNT(DISTINCT o.order_id), 1) AS avg_units_per_order
    FROM Brands b
    JOIN Categories c     ON b.category_id  = c.category_id
    JOIN Products p       ON b.brand_id     = p.brand_id
    JOIN Order_Details od ON p.product_id   = od.product_id
    JOIN Orders o         ON od.order_id    = o.order_id
    WHERE o.order_status = 'Delivered'
    GROUP BY b.brand_id, b.brand_name, c.category_name
    HAVING SUM(od.quantity) > 0
    ORDER BY total_units_sold DESC
  `);
  res.json(rows);
});

module.exports = router;