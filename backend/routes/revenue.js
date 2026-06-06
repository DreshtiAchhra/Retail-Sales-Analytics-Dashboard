// backend/routes/revenue.js
const express = require('express');
const router  = express.Router();
const db      = require('../db');

// Q1 — Total Revenue
router.get('/total', async (req, res) => {
  const [rows] = await db.query(`
    SELECT
      COUNT(order_id)             AS total_orders,
      ROUND(SUM(total_amount), 2) AS total_revenue,
      ROUND(MIN(total_amount), 2) AS min_order_value,
      ROUND(MAX(total_amount), 2) AS max_order_value
    FROM Orders
    WHERE order_status = 'Delivered'
  `);
  res.json(rows[0]);
});

// Q2 — Average Order Value by Payment Method
router.get('/aov', async (req, res) => {
  const [rows] = await db.query(`
    SELECT
      payment_method,
      COUNT(order_id)             AS order_count,
      ROUND(AVG(total_amount), 2) AS avg_order_value,
      ROUND(SUM(total_amount), 2) AS revenue_by_method
    FROM Orders
    WHERE order_status = 'Delivered'
    GROUP BY payment_method
    ORDER BY avg_order_value DESC
  `);
  res.json(rows);
});

// Q3 — Monthly Revenue Trend
router.get('/monthly', async (req, res) => {
  const [rows] = await db.query(`
    SELECT
      YEAR(order_date)            AS order_year,
      MONTH(order_date)           AS order_month,
      MONTHNAME(order_date)       AS month_name,
      COUNT(order_id)             AS total_orders,
      ROUND(SUM(total_amount), 2) AS monthly_revenue
    FROM Orders
    WHERE order_status = 'Delivered'
    GROUP BY YEAR(order_date), MONTH(order_date), MONTHNAME(order_date)
    ORDER BY order_year ASC, order_month ASC
  `);
  res.json(rows);
});

module.exports = router;