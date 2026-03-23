# 🧠 AI Notes Generator

AI Notes Generator is a **full-stack web application** that generates structured study notes using Artificial Intelligence.
Users can sign in using **Google Authentication**, enter a topic, and the system automatically generates well-organized notes using **Google Gemini AI**.

The application helps students quickly create study material for exams, revision, and quick learning.

---

## 🚀 Features

* ✨ AI-powered note generation using **Google Gemini API**
* 🔐 Secure **Google Authentication** with Firebase
* 📝 Generate structured and easy-to-read notes
* 📚 Save and view previously generated notes
* 🎨 Clean and responsive user interface
* ⚡ Fast full-stack architecture with React + Node.js

---

## 🛠 Tech Stack

### Frontend

* React
* Vite
* Redux
* Firebase Authentication
* CSS

### Backend

* Node.js
* Express.js
* MongoDB
* JWT Authentication

### AI

* Google Gemini API

---

## 📂 Project Structure

```
AI-NOTES-GENERATOR
│
├── client                 # React frontend
│   ├── src
│   ├── components
│   ├── pages
│   └── services
│
├── server                 # Node.js backend
│   ├── controllers
│   ├── routes
│   ├── models
│   ├── middleware
│   ├── services
│   └── utils
│
├── .gitignore
└── README.md
```

---

## ⚙️ Installation & Setup

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/1AgrimaOmer/AI-NOTES-GENERATOR.git
cd AI-NOTES-GENERATOR
```

---

### 2️⃣ Install Frontend Dependencies

```bash
cd client
npm install
```

---

### 3️⃣ Install Backend Dependencies

```bash
cd ../server
npm install
```

---

## 🔑 Environment Variables

Create `.env` files in **client** and **server** folders.

### client/.env

```
VITE_FIREBASE_APIKEY=your_firebase_api_key
```

### server/.env

```
MONGO_URI=your_mongodb_connection
JWT_SECRET=your_jwt_secret
GEMINI_API_KEY=your_gemini_api_key
```

⚠️ Never upload `.env` files to GitHub.

---

## ▶️ Running the Project

### Start Backend

```bash
cd server
npm run dev
```

### Start Frontend

```bash
cd client
npm run dev
```

Open the application in your browser:

```
http://localhost:5173
```



## 🌟 Future Improvements

* Export generated notes as **PDF**
* Add **dark mode**
* Add **note sharing**
* AI **summary and flashcards**
* Improve UI/UX

---

## 👩‍💻 Author

**Agrima Omer**

GitHub:
https://github.com/1AgrimaOmer

---

## ⭐ Support

If you like this project, please **give it a star on GitHub** ⭐
