# BuildWise – Construction Material Price Comparison Portal

**BuildWise** is a web-based construction material price comparison platform designed to help contractors, builders and construction professionals find materials and compare prices from registered suppliers.

The platform provides a centralized marketplace where users can explore construction materials, discover suppliers, compare prices and send inquiries.

## Key Features

- **User Authentication:** Secure registration and login for different account types.
- **Material Marketplace:** Browse available construction materials.
- **Price Comparison:** Compare prices of materials from different suppliers.
- **Supplier Directory:** Discover registered construction material suppliers.
- **Inquiry Management:** Send and manage inquiries about materials.
- **Saved Suppliers:** Save suppliers for future reference.
- **Supplier Dashboard:** Manage supplier-related information and materials.
- **Admin Dashboard:** Administrative management features.
- **Reviews:** Support for supplier and service reviews.

## Technology Stack

| Component | Technology |
|---|---|
| Frontend | React.js |
| Build Tool | Vite |
| Backend | Node.js |
| Backend Framework | Express.js |
| Database | MongoDB |
| ODM | Mongoose |
| Authentication | JSON Web Tokens (JWT) |
| Password Security | bcryptjs |
| API Communication | REST API |

## Project Structure

```text
Construction-Material-Portal/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── uploads/
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── .gitignore
└── README.md
```

## Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB database
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/moulyar6-hash/Construction-Material-Portal.git
```

```bash
cd Construction-Material-Portal
```

### 2. Set Up the Backend

```bash
cd backend
npm install
```

Configure the backend environment variables in a `.env` file using your own database connection string and secure JWT secret.

Example:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_jwt_secret
```

Start the backend:

```bash
npm run dev
```

The backend runs at:

`http://localhost:5000`

### 3. Set Up the Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local frontend URL displayed by Vite in your browser.

## Application Modules

1. Authentication Module
2. Contractor / Builder Module
3. Supplier Module
4. Material Management Module
5. Price Comparison Module
6. Inquiry Management Module
7. Saved Suppliers Module
8. Admin Module

## Project Objective

The main objective of BuildWise is to simplify construction material procurement by providing a digital platform for material discovery, supplier identification and price comparison.

It aims to improve transparency, reduce the effort required to find suppliers and support better purchasing decisions.

## Future Enhancements

- Real-time material price updates.
- Location-based supplier recommendations.
- Online payment integration.
- Advanced analytics and reporting.
- Mobile application support.
- AI-powered material recommendations.

## Author

**Moulya R**

GitHub: [moulyar6-hash](https://github.com/moulyar6-hash)

---

*BuildWise – Build Better. Spend Smarter.*
