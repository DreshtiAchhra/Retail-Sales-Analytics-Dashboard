const express = require('express');
const router = express.Router();
const db = require('../db');

// Q11 — Top Customers by Spending
router.get('/top', async (req, res) => {
  const [rows] = await db.query(`
    SELECT
      cu.customer_name, cu.email, cu.city, cu.gender, cu.age,
      COUNT(DISTINCT o.order_id)      AS total_orders,
      ROUND(SUM(o.total_amount), 2)   AS lifetime_spend,
      ROUND(AVG(o.total_amount), 2)   AS avg_order_value,
      MAX(o.order_date)               AS last_order_date,
      DATEDIFF(CURDATE(), MAX(o.order_date)) AS days_since_last_order
    FROM Customers cu
    JOIN Orders o ON cu.customer_id = o.customer_id
    WHERE o.order_status = 'Delivered'
    GROUP BY cu.customer_id, cu.customer_name, cu.email, cu.city, cu.gender, cu.age
    ORDER BY lifetime_spend DESC
    LIMIT 20
  `);
  res.json(rows);
});

// Q12 — Repeat Customers
router.get('/repeat', async (req, res) => {
  const [rows] = await db.query(`
    SELECT
      cu.customer_name, cu.city, cu.gender,
      COUNT(DISTINCT o.order_id)     AS total_orders,
      ROUND(SUM(o.total_amount), 2)  AS total_spent,
      MIN(o.order_date)              AS first_order_date,
      MAX(o.order_date)              AS last_order_date
    FROM Customers cu
    JOIN Orders o ON cu.customer_id = o.customer_id
    WHERE o.order_status = 'Delivered'
    GROUP BY cu.customer_id, cu.customer_name, cu.city, cu.gender
    HAVING COUNT(DISTINCT o.order_id) > 1
    ORDER BY total_orders DESC
  `);
  res.json(rows);
});

module.exports = router;