# 💬 Sara7a App

A full-stack anonymous messaging application inspired by Sarahah, allowing users to receive honest feedback and messages without revealing the sender's identity.

## 🚀 Features

- 🔐 User Authentication (Register & Login)
- 🔑 Secure password hashing using Bcrypt
- 🛡️ JWT-based authorization
- ✉️ Send anonymous messages to users
- 📥 View received messages
- 👤 User profile management
- ✅ Protected routes using middleware
- 🌐 RESTful API architecture

## 🛠️ Built With

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose

### Security & Authentication
- JSON Web Token (JWT)
- bcrypt

### Utilities
- dotenv
- cors
- nodemon

## 📁 Project Structure

```bash
sara7a-app/
│
├── src/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── services/
│   └── utils/
│
├── .env
├── package.json
├── server.js
└── README.md
```

## ⚙️ Installation

### Clone the repository

```bash
git clone https://github.com/Marwankhalill/sara7a-app.git
cd sara7a-app
```

### Install dependencies

```bash
npm install
```

### Configure environment variables

Create a `.env` file in the root directory and add the following:

```env
PORT=3000
DB_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

## ▶️ Running the Application

### Development Mode

```bash
npm run dev
```

### Production Mode

```bash
npm start
```

The server will start on:

```
http://localhost:3000
```

## 📌 API Endpoints

### Authentication

| Method | Endpoint           | Description         |
|---------|-------------------|---------------------|
| POST    | /auth/register    | Register a new user |
| POST    | /auth/login       | Login user          |

### Messages

| Method | Endpoint             | Description                 |
|---------|----------------------|-----------------------------|
| POST    | /messages/:userId    | Send anonymous message      |
| GET     | /messages            | Get received messages       |

## 🔒 Security Features

- Passwords are hashed using **bcrypt**
- Authentication handled with **JWT**
- Protected routes using authentication middleware
- Sensitive data stored in environment variables

## 🧪 Future Improvements

- Email verification
- Password reset functionality
- Real-time notifications
- Search and filtering
- User profile customization

## 🤝 Contributing

Contributions are welcome!

1. Fork the repository
2. Create a new branch

```bash
git checkout -b feature/your-feature
```

3. Commit your changes

```bash
git commit -m "Add your feature"
```

4. Push to the branch

```bash
git push origin feature/your-feature
```

5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 👨‍💻 Author

**Marwan Khalil**

- GitHub: https://github.com/Marwankhalill
