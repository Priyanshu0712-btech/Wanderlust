# 🌍 WanderLust — Full-Stack Vacation Rental Platform

🔗 **Live Demo:** https://wanderlust-55u5.onrender.com/listings

WanderLust is a full-stack vacation rental web application inspired by Airbnb. It allows users to explore, create, and manage unique stays such as villas, cottages, houseboats, and luxury properties.
Built using the **MVC (Model-View-Controller)** architecture, the project ensures clean code organization, maintainability, and scalable backend design.

---

## 🚀 Features

- 🔍 **Search & Filter**  
  Discover listings by destination, category, and stay type.

- 🗺️ **Interactive Maps**  
  Real-time geospatial visualization using Leaflet.

- ☁️ **Cloud Image Uploads**  
  Secure media hosting and optimization via Cloudinary.

- 🔐 **Authentication & Authorization**  
  Secure signup/login using Passport.js with role-based access control.

- ✍️ **Full CRUD Functionality**  
  Authenticated users can create, update, and delete their own listings.

- 💬 **Reviews & Ratings**  
  Users can post reviews and ratings for listings.

- 💰 **Dynamic Pricing UI**  
  Real-time price formatting with tax toggle functionality.

- 📱 **Responsive Design**  
  Fully optimized for desktop.

---

## 🛠️ Tech Stack
### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- Passport.js

### Frontend
- EJS (Embedded JavaScript)
- Bootstrap 5
- Custom CSS

### Cloud & Deployment
- Cloudinary (Image Hosting)
- Leaflet (Geospatial API)
- MongoDB Atlas (Cloud Database)
- Render (Production Deployment)


---

## 📸 Screenshots

### 🏠 Home Page & 🗺️ Listing Details
<p align="center">
  <img src="https://github.com/user-attachments/assets/d1256971-d518-4478-b8d5-a2a501781592" width="45%"  />
  <img src="https://github.com/user-attachments/assets/e9af0c5e-6ddb-4c25-a181-c8080b36d102" width="45%" />
</p>

### 🔐 Sign Up Page &  🔐 Login Page
<p align="center">
  <img src="https://github.com/user-attachments/assets/c5406026-e629-4640-b123-26a6ee453a0f" width="45%"  />
  <img src="https://github.com/user-attachments/assets/e9af0c5e-6ddb-4c25-a181-c8080b36d102" width="45%" />
</p>

### 🔍 Category Filter &  ➕ Create Listing
<p align="center">
  <img src="https://github.com/user-attachments/assets/2eb4c347-5ad7-4114-993d-1ff8b5631ebf" width="45%"  />
  <img src="https://github.com/user-attachments/assets/c3f8feb3-8ca3-4c9d-96aa-d37acf77a150" width="45%" />
</p>


---

## 🧱 Project Architecture (MVC)
wanderlust/

│

├── models/ # Mongoose schemas (Listing, User, Review)

├── routes/ # Route definitions

├── controllers/ # Business logic

├── views/ # EJS templates

├── public/ # Static files (CSS, JS)

├── utils/ # Custom error handling & middleware

├── app.js # Entry point

└── package.json



---

## ⚙️ Installation & Setup

### 1️⃣ Clone the repository

```bash
git clone https://github.com/your-username/wanderlust.git
cd wanderlust
```

### 2️⃣ Install dependencies
```bash
npm install
```

### 3️⃣ Create a .env file

```bash
PORT=any_port
MONGO_URL=your_mongodb_connection_string
SESSION_SECRET=your_secret_key
CLOUD_NAME=your_cloudinary_name
CLOUD_API_KEY=your_cloudinary_key
CLOUD_API_SECRET=your_cloudinary_secret
```

### 4️⃣ Run the application
```bash
node app.js
```

---

## 🔮 Future Enhancements

- 💳 **Payment Integration** – Stripe / Razorpay integration for secure bookings  
- ❤️ **Wishlist Feature** – Allow users to save and manage favorite properties  
- 📊 **Admin Dashboard** – Admin tools for managing users and verifying listings  
- 🧾 **Booking System** – Reservation management and booking flow  
- 🏠 **Availability Calendar** – Real-time property availability tracking


---

## 👨‍💻 Author
- Priyanshu Kumar
