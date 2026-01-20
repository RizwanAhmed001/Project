📘 Invoice Management System (MERN Stack)

A full-stack Invoice & Billing Management System built using the MERN stack.
The application allows businesses to manage customers, products, invoices, and view sales reports through a dashboard.

🚀 Tech Stack
Frontend

React.js

Tailwind CSS

Axios

React Router

Backend

Node.js

Express.js

MongoDB

Mongoose

JWT Authentication

📂 Project Setup
Backend Setup
cd server
npm install
npm run serve


Create a .env file:

PORT=5000
MONGO_URI=your_mongodb_connection
JWT_SECRET=your_secret_key

Frontend Setup
cd frontend
npm install
npm run dev

🔐 Authentication Flow

User registers & logs in

JWT token is generated

Token is stored in localStorage

Protected APIs use token in headers

headers: {
  token: localStorage.getItem("token")
}

📌 API Routes Overview
Auth Routes
Method	Route	Description
POST	/register	User registration
POST	/login	User login
Customer Routes
Method	Route	Description
POST	/addcustomer/create	Add customer
GET	/allcustomers/all	Get all customers
Product Routes
Method	Route	Description
POST	/addproduct/create	Add product
GET	/allproducts/all	Get all products
Invoice Routes
Method	Route	Description
POST	/createinvoice/create	Create invoice
GET	/singleinvoice/:id	Single invoice
GET	/invoice/all	All invoices
Dashboard Route
Method	Route	Description
GET	/dashboard	Dashboard statistics
🧠 Business Logic Explanation

The project follows real-world billing logic used in accounting systems.

Main Concepts:

Customers place orders

Products have stock and price

Invoices store product snapshot

Sales are calculated from invoices

This ensures invoice history remains correct even if product prices change later.

🧾 Invoice Calculation Logic
Steps while creating invoice:

Validate customer and items

Fetch each product from database

Check available stock

Calculate item total:

itemTotal = product.price × quantity


Reduce product stock

Add item snapshot to invoice

Calculate subtotal

Save invoice

Example:
subtotal += product.price * quantity;

invoiceItems.push({
  name: product.name,
  price: product.price,
  quantity,
  total: itemTotal
});

Final totals:
grandTotal = subtotal;


✅ This approach prevents invoice mismatch later.

📊 Dashboard Logic

The dashboard shows real-time business statistics.

Dashboard Includes:

Total customers

Total products

Total invoices

Total sales

Today’s sales

Last 5 invoices

Dashboard Calculation Logic
Total Sales = Sum of all invoice.grandTotal

Today's Sales = Sum of invoices created today


Last invoices are fetched using:

.sort({ createdAt: -1 })
.limit(5)
.populate("customerId")


This allows quick business overview for admins.

📈 Reports Module
Available Reports:

Customer-wise invoice list

Date-wise invoice list

Sales between date range

These reports are generated dynamically using MongoDB queries.

🔒 Security Features

JWT authentication

Protected routes

Token verification middleware

Backend validation checks

💡 Key Highlights

Real-world billing logic

Proper invoice snapshot system

Dashboard analytics

Clean REST APIs

Modular folder structure

Tailwind responsive UI

🧑‍💻 Developer

Rizwan Ahmed

Full Stack MERN Developer
📍 India

⭐ Why This Project Matters

This project demonstrates:

Backend business logic

Database relationship handling

Real accounting flow

Clean API design

Production-level thinking

Exactly what companies expect from a junior MERN developer.