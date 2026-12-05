# BigBasket MERN (UI/UX + Chatbot + Home Hub + 3D animation)

# 🛒 BigBasket – Online Grocery Shopping Platform

A MERN Stack-based online grocery shopping application inspired by BigBasket, designed to provide users with a simple and interactive grocery shopping experience. The application allows users to explore grocery products, search items, filter products by category, brand, and price, manage a shopping basket, and interact with an integrated chatbot for product and delivery-related assistance.

## 📌 Overview

BigBasket is a full-stack web application developed using React.js and Node.js. It provides an organized shopping interface where users can browse different grocery categories, view product prices and discounts, select quantities, and add products to their basket.

The application also includes a chatbot that responds to common customer queries related to products, offers, delivery schedules, and payment methods. MongoDB integration is provided for storing product information, with built-in sample data available when MongoDB is not running.

## ✨ Key Features

- **Product Browsing:** Explore grocery products across multiple categories.
- **Product Search:** Search for products using their names.
- **Category Filtering:** Filter products based on grocery categories.
- **Brand Filtering:** Select products from different available brands.
- **Price Filtering:** Find products according to the selected price range.
- **Shopping Basket:** Add products and manage selected quantities.
- **Discount Display:** View product discounts and calculated selling prices.
- **AI-Style Chatbot:** Interact with a rule-based chatbot for product, offer, delivery, and payment-related queries.
- **3D Animated Design:** Interactive grocery-themed 3D animation on the homepage.
- **Responsive Interface:** Shopping layout adapts to different screen sizes.

## 🛠️ Technologies Used

### Frontend
- React.js
- JavaScript
- HTML5
- CSS3

### Backend
- Node.js
- Express.js
- REST API

### Database
- MongoDB
- Mongoose

### Development Tools
- Visual Studio Code
- npm
- Git
- GitHub

## 🏗️ Project Architecture

The application follows a client-server architecture.

**Frontend:** React.js manages the user interface, product display, search, filters, shopping basket, and chatbot interactions.

**Backend:** Node.js and Express.js handle API requests, product retrieval, filtering operations, and chatbot responses.

**Database:** MongoDB stores product information through Mongoose. Sample product data is available as a fallback when MongoDB is unavailable.

## 📂 Project Structure

```text
bigbasket-mern/
│
├── client/
│   ├── public/
│   │   └── index.html
│   │
│   └── src/
│       ├── App.js
│       ├── App.css
│       └── index.js
│
├── server/
│   ├── index.js
│   ├── products.js
│   └── package.json
│
├── package.json
└── README.md
```

## ⚙️ Installation and Setup

### Prerequisites

Make sure you have installed:

- Node.js (Version 18 or above)
- npm
- MongoDB (Optional)

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the Project

```bash
cd bigbasket-mern
```

### 3. Install Root Dependencies

```bash
npm install
```

### 4. Install Backend Dependencies

```bash
cd server
npm install
```

### 5. Start the Backend Server

```bash
npm start
```

Backend runs at:

`http://localhost:5000`

### 6. Install Frontend Dependencies

Open another terminal:

```bash
cd bigbasket-mern/client
npm install
```

### 7. Start the Frontend Application

```bash
npm start
```

Frontend runs at:

`http://localhost:3000`

## 🔗 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/products` | Retrieve grocery products |
| GET | `/api/products?q=` | Search products |
| GET | `/api/products?category=` | Filter by category |
| GET | `/api/products?brand=` | Filter by brand |
| GET | `/api/products?maxPrice=` | Filter by maximum price |
| POST | `/api/chat` | Send a message to the chatbot |

## 🎨 Design

The application uses a modern grocery-shopping interface with a clean layout and green-themed visual styling.

- Green and white color combination for a fresh shopping appearance.
- Dedicated product cards with prices, discounts, and quantity selection.
- Interactive category navigation and filtering sidebar.
- Animated 3D grocery elements in the homepage banner.
- Floating chatbot interface for customer assistance.
- Shopping basket drawer for viewing selected products.

## 🎯 Project Objectives

- Develop a full-stack grocery shopping application.
- Implement REST API communication between frontend and backend.
- Understand product searching and filtering operations.
- Integrate database connectivity using MongoDB and Mongoose.
- Create an interactive shopping basket experience.
- Implement chatbot functionality for basic customer support.
- Improve practical knowledge of MERN Stack development.

## 🚀 Future Enhancements

- User registration and login authentication.
- Secure online payment gateway integration.
- Order placement and order history.
- Real-time inventory management.
- Product image integration.
- Admin dashboard for product management.
- Personalized product recommendations.
- Live order tracking and delivery updates.

## 👨‍💻 Developer

**Shaik Shane Rabbani**

Computer Science Engineering Student | Software Developer

GitHub: [RABBANI2006-wq](https://github.com/RABBANI2006-wq)

---

⭐ If you find this project useful, consider giving the repository a star!
