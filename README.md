# MERN Backend

A backend application built using Node.js, Express.js, and MongoDB. This project focuses on implementing user authentication, secure password management, email verification, and RESTful API development.

## Tech Stack

- **Runtime:** Node.js
- **Backend Framework:** Express.js
- **Database:** MongoDB
- **ODM:** Mongoose
- **Authentication:** JSON Web Tokens (JWT)
- **Password Hashing:** bcryptjs
- **Email Services:** Nodemailer and Mailtrap
- **Validation:** Express Validator
- **Other Tools:** Cookie Parser, CORS, dotenv

## Features

### Authentication & Authorization
- User registration with username, email, and password.
- Secure password hashing using bcrypt.
- User login and logout.
- JWT-based access and refresh tokens.
- Protected routes using authentication middleware.
- Get currently authenticated user details.

### Email Verification
- Email verification using temporary tokens.
- Resend email verification functionality.
- Token expiry for enhanced security.

### Password Management
- Forgot password functionality.
- Password reset using temporary tokens.
- Change current password functionality.
- Password validation and secure storage.

### API Features
- RESTful API architecture.
- Centralized error handling.
- Standardized API responses.
- Request validation middleware.
- MongoDB database integration.

## Project Structure

```text
BACKEND_PROJECT/
│
├── public/
│   └── images/
│
├── src/
│   ├── controllers/
│   │   ├── auth.controller.js
│   │   └── healthcheck.controller.js
│   │
│   ├── db/
│   │   └── index.js
│   │
│   ├── middlewares/
│   │   ├── auth.middleware.js
│   │   └── validator.middleware.js
│   │
│   ├── models/
│   │   └── user.models.js
│   │
│   ├── routes/
│   │   ├── auth.routes.js
│   │   └── healthcheck.routes.js
│   │
│   ├── utils/
│   │   ├── api-error.js
│   │   ├── api-response.js
│   │   ├── async-handler.js
│   │   ├── constants.js
│   │   └── mail.js
│   │
│   ├── validators/
│   │   └── index.js
│   │
│   ├── app.js
│   └── index.js
│
├── .env
├── .gitignore
├── package.json
└── package-lock.json
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/Suryansh19Srivastava/MERN.git
```

### 2. Navigate to the project directory

```bash
cd MERN
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the root directory.

Configure the following variables according to your local setup:

```env
PORT=8000

MONGO_URI=your_mongodb_connection_string

CORS_ORIGIN=http://localhost:5173

ACCESS_TOKEN_SECRET=your_access_token_secret
ACCESS_TOKEN_EXPIRY=1d

REFRESH_TOKEN_SECRET=your_refresh_token_secret
REFRESH_TOKEN_EXPIRY=10d

MAILTRAP_SMTP_HOST=your_smtp_host
MAILTRAP_SMTP_PORT=your_smtp_port
MAILTRAP_SMTP_USER=your_smtp_username
MAILTRAP_PASS=your_smtp_password
```

Use the environment variable names required by the application configuration. Never upload your actual `.env` file or credentials to GitHub.

### 5. Start the development server

```bash
npm run dev
```

The server will run at:

```text
http://localhost:8000
```

## API Endpoints

Base URL: `/api/v1`

### Health Check

| Method | Endpoint | Description |
|---|---|---|
| GET | `/healthcheck` | Check server status |

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/auth/register` | Register a new user |
| POST | `/auth/login` | Login user |
| POST | `/auth/logout` | Logout authenticated user |
| GET | `/auth/current-user` | Get current user |
| POST | `/auth/refresh-token` | Refresh access token |
| GET | `/auth/verify-email/:verificationToken` | Verify email |
| POST | `/auth/resend-verification-email` | Resend verification email |
| POST | `/auth/forgot-password` | Request password reset |
| POST | `/auth/reset-password/:resetToken` | Reset password |
| POST | `/auth/change-password` | Change current password |

**Note:** Protected endpoints require valid authentication.

## Running Scripts

| Command | Description |
|---|---|
| `npm install` | Install project dependencies |
| `npm run dev` | Start development server using Nodemon |
| `npm start` | Start production server |

## Security

- Passwords are hashed before being stored.
- Authentication is handled through JWT.
- Sensitive configuration is stored in environment variables.
- Protected routes require authentication.
- Temporary verification and password reset tokens have expiry times.

## Author

**Suryansh Srivastava**

GitHub: [@Suryansh19Srivastava](https://github.com/Suryansh19Srivastava)

---

This project is part of my backend development learning and practical implementation of Node.js, Express.js, MongoDB, and authentication systems.
