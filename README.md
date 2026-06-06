Retail Sales Analytics Dashboard

A full-stack business intelligence dashboard built for a Cosmetics and Clothing retail business.
This project transforms raw MySQL sales data into meaningful visual insights — helping business 
owners understand revenue trends, identify top-performing products and brands, analyze customer 
loyalty, and discover untapped market opportunities, all through an interactive React dashboard.


---


Project Objective

Retail businesses generate enormous amounts of transactional data every day, but most owners 
lack the tools to make sense of it. This project bridges that gap by providing a clean, 
interactive analytics dashboard that answers critical business questions like — Which products 
are selling the most? Which customers are most loyal? Are we missing trending products that our 
competitors are already selling? The goal is to turn data into decisions.


---


Tech Stack

Database        — MySQL
Backend         — Node.js, Express.js
Frontend        — React.js
Charts          — Recharts
API Client      — Axios


---


Business Modules

The dashboard is organized into 7 analytical modules, each targeting a specific area of 
the retail business.

Module 1 — Revenue Analysis
Tracks total revenue generated, average order value by payment method, and monthly revenue 
trends. Helps identify whether the business is growing and which months drive the most sales.

Module 2 — Product Demand Analysis
Identifies the top 10 best-selling products, the least selling products at risk of becoming 
dead stock, and the products generating the highest revenue regardless of units sold.

Module 3 — Brand Performance Analysis
Compares brands by total revenue and units sold. Helps the business decide which brands deserve 
more shelf space, marketing investment, or better supplier terms.

Module 4 — Category Analysis
Breaks down performance between Cosmetics and Clothing categories. Compares revenue share and 
units sold to determine where future investment should be directed.

Module 5 — Customer Loyalty Analysis
Identifies the top 20 customers by lifetime spend and highlights repeat buyers. Applies RFM 
thinking — Recency, Frequency, Monetary — to segment loyal customers from at-risk ones.

Module 6 — Market Gap Analysis
The most unique module. Compares trending products from market data against the current 
inventory and surfaces high-demand products that the retailer is not currently selling. 
This is a direct opportunity map for product expansion.

Module 7 — Advanced Growth Analysis
Uses SQL Window Functions to rank products by revenue contribution both globally and within 
each category. Also tracks Month-over-Month revenue growth using the LAG function, showing 
whether the business is growing, declining, or staying flat each month.


---


Advanced SQL Concepts Used

This project goes well beyond basic queries. The following advanced SQL techniques were 
implemented across 15 queries.

Window Functions using RANK, DENSE_RANK, and LAG for ranking and growth calculations
Common Table Expressions for clean, readable multi-step queries
Multi-table JOINs connecting up to 5 tables in a single query
Correlated Subqueries using NOT EXISTS for market gap detection
Aggregate Functions combined with HAVING for post-group filtering
MySQL Date Functions for time-series monthly trend analysis
COALESCE and NULLIF for handling edge cases like zero sales and division by zero


---


Database Structure

The MySQL database contains 7 tables covering the full retail data model.

Categories — product category definitions
Brands — brand details linked to categories
Products — full product catalogue with pricing and stock
Customers — customer profiles with demographic data
Orders — order transactions with payment and status info
Order Details — line items linking orders to products
Market Trends — external trending product data for gap analysis


---


Getting Started

Prerequisites
Make sure you have Node.js and MySQL installed and running on your machine.

Backend Setup

cd backend
npm install
node server.js

Frontend Setup

cd frontend
npm install
npm start

Environment Variables
Create a file named .env inside the backend folder and add the following.

DB_HOST=localhost
DB_USER=your_mysql_username
DB_PASSWORD=your_mysql_password
DB_NAME=your_database_name
PORT=5000

Once both servers are running, open your browser and visit http://localhost:3000


---


Project Structure

retail-dashboard/
├── backend/
│   ├── server.js
│   ├── db.js
│   └── routes/
│       ├── revenue.js
│       ├── products.js
│       ├── brands.js
│       ├── categories.js
│       ├── customers.js
│       ├── marketgap.js
│       └── growth.js
└── frontend/
    └── src/
        ├── App.jsx
        ├── components/
        │   ├── Sidebar.jsx
        │   └── Shared.jsx
        └── pages/
            ├── RevenuePage.jsx
            ├── ProductsPage.jsx
            ├── BrandsPage.jsx
            ├── CategoriesPage.jsx
            ├── CustomersPage.jsx
            ├── MarketGapPage.jsx
            └── GrowthPage.jsx


---


Key Features

Real-time data fetched directly from a live MySQL database
Interactive charts including Line, Bar, Pie, and Composed chart types
KPI scorecards giving instant business overview on every module
Color-coded alerts for dead stock products and at-risk customers
Market gap identification to guide product sourcing decisions
Month-over-Month growth tracking with visual trend indicators
Clean sidebar navigation across all 7 business modules


---


What I Learned

Building this project strengthened my understanding of relational database design, advanced 
SQL analytics, REST API development, and React-based data visualization. The most challenging 
and rewarding part was implementing the Market Gap Analysis and the Month-over-Month growth 
tracking using SQL Window Functions — concepts that are widely used in real-world business 
intelligence and data analytics roles.
