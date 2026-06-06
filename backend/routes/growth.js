const express = require('express');
const router = express.Router();
const db = require('../db');

// Q14 — Product Revenue Ranking
router.get('/ranking', async (req, res) => {
  const [rows] = await db.query(`
    WITH ProductRevenue AS (
      SELECT
        p.product_name, b.brand_name, c.category_name,
        ROUND(SUM(od.subtotal), 2) AS total_revenue,
        SUM(od.quantity)           AS units_sold
      FROM Order_Details od
      JOIN Products p   ON od.product_id = p.product_id
      JOIN Brands b     ON p.brand_id    = b.brand_id
      JOIN Categories c ON b.category_id = c.category_id
      JOIN Orders o     ON od.order_id   = o.order_id
      WHERE o.order_status = 'Delivered'
      GROUP BY p.product_id, p.product_name, b.brand_name, c.category_name
    )
    SELECT
      product_name, brand_name, category_name,
      total_revenue, units_sold,
      RANK() OVER(ORDER BY total_revenue DESC) AS overall_rank,
      DENSE_RANK() OVER(
        PARTITION BY category_name
        ORDER BY total_revenue DESC
      ) AS category_rank
    FROM ProductRevenue
    ORDER BY overall_rank ASC
    LIMIT 20
  `);
  res.json(rows);
});

// Q15 — Month-over-Month Growth
router.get('/mom', async (req, res) => {
  const [rows] = await db.query(`
    WITH MonthlyRevenue AS (
      SELECT
        YEAR(order_date)            AS yr,
        MONTH(order_date)           AS mo,
        MONTHNAME(order_date)       AS month_name,
        ROUND(SUM(total_amount), 2) AS monthly_revenue,
        COUNT(order_id)             AS order_count
      FROM Orders
      WHERE order_status = 'Delivered'
      GROUP BY YEAR(order_date), MONTH(order_date), MONTHNAME(order_date)
    )
    SELECT
      yr, month_name, monthly_revenue, order_count,
      LAG(monthly_revenue, 1) OVER(ORDER BY yr, mo) AS prev_month_revenue,
      ROUND(monthly_revenue -
        LAG(monthly_revenue, 1) OVER(ORDER BY yr, mo), 2) AS revenue_change,
      ROUND(
        (monthly_revenue - LAG(monthly_revenue, 1) OVER(ORDER BY yr, mo))
        * 100 /
        NULLIF(LAG(monthly_revenue, 1) OVER(ORDER BY yr, mo), 0),
      2) AS growth_pct
    FROM MonthlyRevenue
    ORDER BY yr ASC, mo ASC
  `);
  res.json(rows);
});

module.exports = router;