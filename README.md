# Bitmax-Tech Auth System

Bitmax-Tech is a full-stack web authentication application with registration, login, OTP verification, password recovery, profile management, and a protected user dashboard.

## Live Demo

**[Open the live application](https://auth-system-drs7.onrender.com)**

The live demo is hosted on Render. It may take a few moments to load if the service is starting from sleep.

## Features

- User registration and account creation
- Email and password login
- Phone authentication with OTP
- Email OTP verification
- Password reset and forgotten password recovery
- User dashboard and profile settings
- Protected authentication flows
- Responsive interface built with React and Tailwind CSS
- MongoDB-backed user data
- JWT-based authentication
- Nodemailer integration for email OTP and recovery

## Tech Stack

### Frontend

- React 19
- Vite
- React Router
- Tailwind CSS
- Axios
- Lucide React
- Oxlint

### Backend

- Node.js     
- Express 5
- MongoDB with Mongoose
- JSON Web Tokens
- bcryptjs
- Nodemailer
- CORS and dotenv

## Project Structure

```text
Auth-System/
├── Backend/
│   ├── api/
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
└── frontend/
    ├── public/
    ├── src/
    │   ├── Components/
    │   ├── Pages/
    │   ├── services/
    │   ├── context/
    │   ├── App.jsx
    │   └── main.jsx
    └── package.json
```

## Getting Started

### Prerequisites

- Node.js 18 or later
- npm
- MongoDB database
- Email service credentials for Nodemailer

### 1. Clone the Repository

```bash
git clone https://github.com/ersaumya-devi/Auth-System.git
cd Auth-System
```

### 2. Configure the Backend

```bash
cd Backend
npm install
```

Create a `.env` file inside `Backend` and add the required environment variables:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
EMAIL_USER=your_email_address
EMAIL_PASS=your_email_app_password
```

Start the backend:

```bash
npm run dev
```

The API will run at `http://localhost:5000` by default.

### 3. Configure the Frontend

Open a new terminal:

```bash
cd frontend
npm install
npm run dev
```

Vite will print the local development URL, normally `http://localhost:5173`.

## API Routes

All authentication routes are available under `/api/auth`.

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/verify-otp` | Verify email OTP |
| POST | `/api/auth/set-password` | Set a password after verification |
| POST | `/api/auth/login-password` | Log in with email and password |
| POST | `/api/auth/forgot-password` | Request password reset OTP |
| POST | `/api/auth/resend-otp` | Resend a verification OTP |
| POST | `/api/auth/reset-password` | Reset the account password |
| POST | `/api/auth/send-phone-otp` | Send a phone OTP |
| POST | `/api/auth/verify-phone-otp` | Verify a phone OTP |

## Available Scripts

### Backend

```bash
npm start       # Start the server
npm run dev     # Start with nodemon
```

### Frontend

```bash
npm run dev     # Start the Vite development server
npm run build   # Create a production build
npm run preview # Preview the production build
npm run lint    # Run Oxlint
```

## Deployment

The frontend can be deployed to Vercel or another static hosting provider, while the backend can be deployed to Render or a Node-compatible host.

Make sure the following deployment settings are configured:

- Backend environment variables are set on the server
- The frontend API URL points to the deployed backend
- Allowed frontend origins are included in the backend CORS configuration
- MongoDB network access allows the deployed backend

## Environment Notes

Do not commit real credentials or `.env` files to the repository. Use environment variables for secrets in local development and hosting platforms.

## Contributing

Contributions are welcome.

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push the branch
5. Open a pull request

## License

No license has been specified for this project. All rights remain with the repository owner unless a license is added.
