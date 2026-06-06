const express = require('express');
const router = express.Router();
const db = require('../db');

// Q13 — Trending Products Missing from Inventory
router.get('/gaps', async (req, res) => {
  const [rows] = await db.query(`
    SELECT
      mt.product_name        AS trending_product,
      mt.category_name       AS category,
      ROUND(AVG(mt.popularity_score), 2) AS avg_popularity_score,
      MAX(mt.trend_month)    AS most_recent_trend_month,
      'NOT IN INVENTORY'     AS stock_status
    FROM Market_Trends mt
    WHERE NOT EXISTS (
      SELECT 1 FROM Products p
      WHERE LOWER(p.product_name)
        LIKE CONCAT('%', LOWER(mt.product_name), '%')
    )
    GROUP BY mt.product_name, mt.category_name
    HAVING AVG(mt.popularity_score) >= 70
    ORDER BY avg_popularity_score DESC
  `);
  res.json(rows);
});

module.exports = router;