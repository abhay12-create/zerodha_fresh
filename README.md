# Zerodha Trading Platform Clone (MERN Stack)

A full-stack stock trading dashboard and backend API inspired by Zerodha Kite, built with the MERN stack and deployed on Render.

## Live Links
- Live Trading Dashboard: https://zerodha-dashboard-ars7.onrender.com
- Backend REST API: https://zerodha-fresh.onrender.com

Note: Since the backend runs on Render's free tier, the initial API request after inactivity may take up to ~50 seconds to wake up.

## Features
- Portfolio Holdings View (/holdings): Displays portfolio holdings (13 instruments including RELIANCE, TCS, INFY, HDFCBANK, WIPRO, SBIN, ITC, BHARTIARTL, HINDUNILVR, KPITTECH, M&M, SGBMAY29, and TATAPOWER) with quantity, average cost, LTP (demo/stored values from MongoDB, not a real-time stock exchange feed), current value, P&L, and net/day change.
- Order Placement & Order History (/orders, /newOrder): Place buy/sell orders and view saved orders persisted in MongoDB Atlas.
- Watchlist & Navigation: Browse stocks and switch across Dashboard, Orders, Holdings, Positions, Funds, and Apps with client-side SPA routing rewrites.

## Screenshots
Add screenshots in your repository (for example under screenshots/) and link them here once captured:
- Dashboard View: ![Dashboard View](./screenshots/dashboard.png)
- Portfolio Holdings View: ![Portfolio Holdings View](./screenshots/holdings.png)
- Orders View: ![Orders View](./screenshots/orders.png)

## Tech Stack
- Frontend & Dashboard: React, React Router, Axios, Chart.js, Material UI
- Backend: Node.js, Express.js, Mongoose, CORS, Body-Parser
- Database & Hosting: MongoDB Atlas, Render (Static Site + Web Service)

## API Documentation
| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | /allHoldings | Fetch holdings |
| GET | /allPositions | Fetch positions |
| GET | /allOrders | Fetch order history |
| POST | /newOrder | Place a new order |

### Sample API Responses
GET /allHoldings
[
  {
    "name": "INFY",
    "qty": 1,
    "avg": 1350.5,
    "price": 1555.45,
    "net": "+15.18%",
    "day": "-1.60%"
  }
]

GET /allPositions
[
  {
    "product": "CNC",
    "name": "EVEREADY",
    "qty": 2,
    "avg": 316.27,
    "price": 312.35,
    "net": "+0.58%",
    "day": "-1.24%",
    "isLoss": false
  }
]

GET /allOrders
[
  {
    "name": "TCS",
    "qty": 5,
    "price": 3850,
    "mode": "BUY"
  }
]

## Project Structure
- backend/ - Express server, Mongoose schemas/models (HoldingsModel, OrdersModel, PositionsModel), and REST routes (/allHoldings, /allPositions, /allOrders, /newOrder).
- dashboard/ - React trading dashboard (Orders, Holdings, Positions, WatchList, Funds).
- frontend/ - Landing page and informational views.

## Environment Variables
Create a .env file inside backend/ with required variables (never commit real secrets or credentials):
- MONGO_URI=<your_mongodb_atlas_connection_string>
- PORT=<optional_server_port>

## Local Setup
1. Clone the repository:
   git clone https://github.com/abhay12-create/zerodha_fresh.git
   cd zerodha_fresh

2. Start the backend:
   cd backend
   npm install
   npm start

3. Start the dashboard:
   cd ../dashboard
   npm install
   npm start

4. Start the frontend (run if frontend/ has a start script configured in package.json):
   cd ../frontend
   npm install
   npm start

## Disclaimer
This is an educational and demo project built for learning full-stack MERN development. It is not an actual stock trading or financial advisory platform, and all stock prices, holdings, positions, and order data are simulated/demo records rather than live market data.
