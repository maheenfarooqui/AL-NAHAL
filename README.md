# 🍯 Al-Nahal Honey

A full-stack MERN e-commerce store for **Al-Nahal**, a real raw-honey business in Pakistan. Customers browse honey, add to cart and order with Cash on Delivery; the owner manages products and orders from an admin panel.

Al-Nahal Honey allows customers to explore honey products, manage their shopping carts, and place orders through a user-friendly interface. It also includes authentication and product management functionality for administrators.

**Live demo:** https://al-nahal.vercel.app

## 📸 Screenshots

| Home | Store | Cart & checkout |
| --- | --- | --- |
| ![Home page](docs/screenshots/home.jpg) | ![Store page](docs/screenshots/store.jpg) | ![Cart and Cash on Delivery checkout](docs/screenshots/cart-checkout.jpg) |

## 🔒 Highlights

- Prices and totals are calculated on the server from the database, never trusted from the browser.
- Stock is decreased inside a MongoDB transaction, so two customers can't buy the last jar twice.
- Guests can check out with Cash on Delivery; orders placed as a guest show up under "My Orders" after signing in with Google using the same email.
- Helmet, rate limiting on login and order routes, and admin-only routes checked on the server.

## ✨ Features

- **User Authentication:** Register, login, logout, and Google OAuth authentication.
- **Product Catalog:** Browse available honey products.
- **Product Details:** View individual product information.
- **Shopping Cart:** Add products, update quantities, and remove items.
- **Checkout:** Proceed through the order placement process.
- **Admin Product Management:** Create, update, and delete products.
- **Image Uploads:** Product images hosted using ImageKit.
- **Database Integration:** MongoDB for storing application data.
- **Responsive Design:** User-friendly experience across different screen sizes.

## 🛠️ Tech Stack

### Frontend
- React
- Vite
- JavaScript
- Tailwind CSS
- Redux Toolkit
- React Router
- Axios
- Framer Motion
- Lucide React

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- Passport.js
- Google OAuth 2.0
- JWT Authentication
- ImageKit

## 📁 Project Structure

```text
AL-NAHAL/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── data/
│   │   ├── pages/
│   │   └── redux/
│   └── package.json
│
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   ├── db/
│   │   ├── middlewares/
│   │   ├── models/
│   │   └── routes/
│   ├── server.js
│   └── package.json
│
└── README.md
```

## 🚀 Getting Started

Follow these steps to run the project locally.

### 1. Clone the Repository

```bash
git clone https://github.com/maheenfarooqui/AL-NAHAL.git
cd AL-NAHAL
```

### 2. Setup the Backend

```bash
cd backend
npm install
```

Create a `.env` file in the backend directory:

```env
PORT=3000
MONGO_URI=your_mongodb_connection_string
JWTSECRECT_KEY=your_jwt_secret

GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
GOOGLE_CALLBACK_URL=http://localhost:3000/api/auth/google/callback

# ImageKit credentials
IMAGEKIT_PUBLIC_KEY=your_public_key
IMAGEKIT_PRIVATE_KEY=your_private_key
IMAGEKIT_URL_ENDPOINT=your_imagekit_url_endpoint
```

Start the backend:

```bash
npm run dev
```

### 3. Setup the Frontend

Open a new terminal:

```bash
cd frontend
npm install
```

Create a `.env` file in the frontend directory:

```env
VITE_API_URL=your_backend_api_url
```

Start the frontend:

```bash
npm run dev
```

Open the local URL provided by Vite in your browser.

## 🔐 Environment Variables

The project requires environment variables for database connectivity, authentication, image uploads, and API communication.

**Important:** Never commit `.env` files, API secrets, database credentials, or private keys to GitHub.

## ☁️ Deployment

The application uses the following deployment services:

- **Frontend:** Vercel
- **Backend:** Render
- **Database:** MongoDB Atlas
- **Image Storage:** ImageKit

Production environment variables and OAuth callback URLs must be configured in the respective deployment dashboards.

## 🔮 Future Improvements

- Online payment gateway integration.
- Cash on Delivery order management.
- Complete admin order management dashboard.
- Order tracking and customer order history.
- Improved product filtering and search.

## 👩‍💻 Author

**Maheen Zuhra**

Frontend & Full-Stack Developer

- Portfolio: https://maheen-zuhra-portfolio.vercel.app
- GitHub: Add your GitHub profile URL
- LinkedIn: Add your LinkedIn profile URL

---

⭐ If you find this project interesting, feel free to explore the repository!
