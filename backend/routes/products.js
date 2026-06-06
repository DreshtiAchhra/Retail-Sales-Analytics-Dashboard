const express = require('express');
const router = express.Router();
const db = require('../db');

// Q4 — Top 10 Selling Products
router.get('/top', async (req, res) => {
  const [rows] = await db.query(`
    SELECT
      p.product_name, b.brand_name, c.category_name,
      SUM(od.quantity)            AS total_units_sold,
      ROUND(SUM(od.subtotal), 2)  AS total_revenue
    FROM Order_Details od
    JOIN Products p   ON od.product_id = p.product_id
    JOIN Brands b     ON p.brand_id    = b.brand_id
    JOIN Categories c ON b.category_id = c.category_id
    JOIN Orders o     ON od.order_id   = o.order_id
    WHERE o.order_status = 'Delivered'
    GROUP BY p.product_id, p.product_name, b.brand_name, c.category_name
    ORDER BY total_units_sold DESC
    LIMIT 10
  `);
  res.json(rows);
});

// Q5 — Least Selling Products
router.get('/least', async (req, res) => {
  const [rows] = await db.query(`
    SELECT
      p.product_name, b.brand_name, c.category_name,
      p.stock_quantity                       AS current_stock,
      COALESCE(SUM(od.quantity), 0)          AS total_units_sold,
      ROUND(COALESCE(SUM(od.subtotal), 0), 2) AS total_revenue
    FROM Products p
    JOIN Brands b     ON p.brand_id    = b.brand_id
    JOIN Categories c ON b.category_id = c.category_id
    LEFT JOIN Order_Details od ON p.product_id = od.product_id
    LEFT JOIN Orders o         ON od.order_id  = o.order_id
      AND o.order_status = 'Delivered'
    GROUP BY p.product_id, p.product_name, b.brand_name, c.category_name, p.stock_quantity
    ORDER BY total_units_sold ASC
    LIMIT 10
  `);
  res.json(rows);
});

// Q6 — Highest Revenue Products
router.get('/revenue', async (req, res) => {
  const [rows] = await db.query(`
    SELECT
      p.product_name, b.brand_name, c.category_name,
      p.price                         AS unit_price,
      SUM(od.quantity)                AS units_sold,
      ROUND(SUM(od.subtotal), 2)      AS total_revenue
    FROM Order_Details od
    JOIN Products p   ON od.product_id = p.product_id
    JOIN Brands b     ON p.brand_id    = b.brand_id
    JOIN Categories c ON b.category_id = c.category_id
    JOIN Orders o     ON od.order_id   = o.order_id
    WHERE o.order_status = 'Delivered'
    GROUP BY p.product_id, p.product_name, b.brand_name, c.category_name, p.price
    ORDER BY total_revenue DESC
    LIMIT 10
  `);
  res.json(rows);
});

module.exports = router;