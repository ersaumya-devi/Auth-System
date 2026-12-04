/* Generates PROJECT_DOCUMENTATION.pdf for the Bitmax project */
const fs = require('fs');
const { PDFDocument } = require('pdfkit');

const OUTPUT = '/E/Bitmax-Tech/frontend/PROJECT_DOCUMENTATION.pdf';

const doc = new PDFDocument({ size: 'A4', margin: 50, info: { Title: 'Bitmax - Project Documentation' } });
doc.pipe(fs.createWriteStream(OUTPUT));

const black = (opts = {}) => ({ ...opts, color: opts.color || '#000000' });

// ---------- helpers ----------
function heading(text, level = 1) {
  doc.addPage();
  doc.moveDown(1.5);
  doc.fontSize(level === 1 ? 24 : 18).font('Helvetica-Bold').fillColor('#1e3a8a').text(text);
  doc.moveDown(0.8);
  doc.fillColor('#000000').lineWidth(1.5).strokeColor('#1e3a8a');
  doc.moveDown(0.5);
}

function subheading(text) {
  doc.moveDown(1);
  doc.fontSize(14).font('Helvetica-Bold').fillColor('#1e3a8a').text(text);
  doc.moveDown(0.6);
}

function paragraph(text, opts = {}) {
  doc.fontSize(11).font('Helvetica').fillColor('#222222').text(text, { align: opts.align });
}

function spacer(h = 10) {
  doc.moveDown(h);
}

function table(rows, opts = {}) {
  spacer(0.5);
  const colCount = Math.max(...rows.map((r) => r.length));
  const pageWidth = doc.width;
  const margin = doc.margin || 50;
  const usable = pageWidth - margin * 2;
  const colWidth = usable / colCount;
  let y = doc.y;
  const rowHeight = 16;
  rows.forEach((row, ri) => {
    if (ri === 0) {
      doc.fillColor('#1e3a8a').rect(margin, y, usable, rowHeight).fill();
      doc.fillColor('#ffffff').font('Helvetica-Bold').fontSize(10);
      row.forEach((cell, ci) => {
        doc.text(cell, margin + ci * colWidth + 4, y + 4, { width: colWidth - 8, align: 'left' });
      });
    }
    y += rowHeight;
    row.forEach((cell, ci) => {
      doc.fillColor('#222222').font('Helvetica').fontSize(10);
      doc.text(cell, margin + ci * colWidth + 4, y - rowHeight + 4, { width: colWidth - 8, align: 'left' });
    });
    y += 2;
  });
  doc.y = y + 10;
}

function codeBlock(text) {
  spacer(0.5);
  const lines = text.split('\n');
  doc.font('Courier').fontSize(9).fillColor('#222222');
  lines.forEach((line) => {
    doc.text(line, { align: 'left' });
    doc.moveDown(0.2);
  });
  doc.moveDown(0.5);
}

function pageNumberFooter(totalPages) {
  for (let i = 1; i <= totalPages; i++) {
    doc.switchPage(i);
    doc.moveDown(2);
    doc.fontSize(9).font('Helvetica').fillColor('#666666').text(`Page ${i} of ${totalPages}`);
  }
}

// ---------- TITLE PAGE ----------
doc.addPage();
doc.fillColor('#1e3a8a');
doc.fontSize(42).font('Helvetica-Bold').text('Bitmax', { align: 'center' });
doc.moveDown(0.6);
doc.fillColor('#333333');
doc.fontSize(22).font('Helvetica').text('Full Stack Authentication & Dashboard Application', { align: 'center' });
doc.moveDown(1.5);
doc.fillColor('#555555');
doc.fontSize(14).font('Helvetica').text('Complete Technical Documentation', { align: 'center' });
doc.moveDown(3);
doc.fillColor('#777777');
doc.fontSize(11).font('Helvetica').text('Generated: December 2026', { align: 'center' });
doc.fontSize(11).font('Helvetica').text('Frontend: React 19 + Vite | Backend: Express + MongoDB + JWT', { align: 'center' });

// ---------- TOC ----------
doc.addPage();
headingTOC();
const toc = [
  ['1. Project Overview and Purpose', '3'],
  ['2. Complete Project Folder Structure', '4'],
  ['3. Technologies and Frameworks Used', '5'],
  ['4. Frontend Architecture and Components', '6'],
  ['5. Backend Architecture and API Details', '8'],
  ['6. Database Structure and Relationships', '10'],
  ['7. Authentication and Authorization Flow', '12'],
  ['8. All Major Features and Functionalities', '14'],
  ['9. Important Files and Their Explanations', '16'],
  ['10. Installation and Setup Instructions', '18'],
  ['11. Environment Variables Required', '19'],
  ['12. How to Run the Project Locally', '20'],
  ['13. API Documentation', '22'],
  ['14. Testing and Build Instructions', '24'],
  ['15. Known Issues and Limitations', '25'],
  ['16. Future Improvements', '26'],
];
toc.forEach((row) => {
  doc.fontSize(12).font('Helvetica').fillColor('#222222').text(`${row[0]}`, { continued: false });
  doc.fontSize(12).font('Helvetica-Bold').fillColor('#1e3a8a').text(row[1], { align: 'right' });
  doc.moveDown(1.1);
});

// ---------- 1. PROJECT OVERVIEW ----------
heading('1. Project Overview and Purpose');
paragraph('Bitmax is a full-stack web application designed for secure user authentication, account verification and dashboard access.');
paragraph('The platform combines a React single-page frontend with an Express REST API backed by MongoDB, using JWT based access tokens and multi-factor authentication flows (email OTP and phone OTP).');
paragraph('The application allows users to register with name, email and mobile number, verify via email OTP, set a strong password, login with email/password or OTP, reset forgotten passwords, and sign in with Google (Google Sign-In has been fully removed from the codebase as of this documentation).');
spacer();

// ---------- 2. FOLDER STRUCTURE ----------
heading('2. Complete Project Folder Structure');
subheading('Frontend (E:\\Bitmax-Tech\\frontend)');
codeBlock(`frontend/
├── public/
│   └── Images/            # Static images and assets
├── src/
│   ├── assets/            # Static assets
│   ├── Components/        # Reusable UI components
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   └── Toast.jsx
│   ├── context/           # React contexts
│   │   ├── ToastContext.jsx
│   │   └── useToast.js
│   ├── Pages/             # Route-level page components
│   │   ├── AuthMethod.jsx
│   │   ├── Dashboard.jsx
│   │   ├── EmailOTP.jsx
│   │   ├── EmailPassword.jsx
│   │   ├── ForgotPassword.jsx
│   │   ├── PhoneLogin.jsx
│   │   ├── Register.jsx
│   │   ├── ResetOTP.jsx
│   │   ├── ResetPassword.jsx
│   │   ├── SetPassword.jsx
│   │   ├── VerifyOTP.jsx
│   │   ├── VerifyPhoneOTP.jsx
│   │   └── Settings.jsx
│   ├── services/          # API layer
│   │   └── authService.js
│   ├── App.css
│   ├── App.jsx            # Root component + routing
│   ├── firebase.js        # Firebase auth (REMOVED)
│   ├── index.css          # Global styles (Tailwind + toasts)
│   └── main.jsx           # React entry point
├── index.html
├── package.json
├── vite.config.js
└── .env`);
spacer();

subheading('Backend (E:\\Bitmax-Tech\\Backend)');
codeBlock(`backend/
├── api/
│   └── index.js          # Vercel serverless entry (exports Express app)
├── config/
│   └── db.js             # MongoDB connection
├── controllers/
│   └── authController.js # Auth API controllers
├── middleware/           # Auth middleware (empty / pending)
├── models/
│   └── User.js           # MongoDB user schema
├── routes/
│   └── authRoutes.js     # Auth API routes
├── .env
├── package.json
├── server.js             # Express app entry
└── vercel.json           # Vercel serverless configuration`);

// ---------- 3. TECHNOLOGIES ----------
heading('3. Technologies and Frameworks Used');
table(
  [
    ['Layer', 'Technology'],
    ['Frontend UI', 'React 19.3'],
    ['Frontend Build', 'Vite 8.4'],
    ['Styling', 'Tailwind CSS 4.3'],
    ['Routing', 'React Router 7.18'],
    ['HTTP Client', 'Axios 1.21 / Fetch API'],
    ['Icons', 'lucide-react'],
    ['Toast', 'Custom React context'],
    ['Backend Runtime', 'Node.js + Express 5.3'],
    ['Database', 'MongoDB via Mongoose 9.13'],
    ['Auth', 'JWT (jsonwebtoken), bcryptjs'],
    ['Email OTP', 'Nodemailer + HMAC OTP'],
    ['Deployment', 'Vercel (serverless)'],
  ],
  { defaultStyle: {} }
);
spacer();

// ---------- 4. FRONTEND ARCHITECTURE ----------
heading('4. Frontend Architecture and Components');
subheading('Entry and Root');
paragraph('main.jsx bootstraps React, wraps the app in StrictMode and renders <App />. The Google OAuth provider was removed.');
paragraph('App.jsx defines all routes and contains the AuthGate component used as a protected layout route.');
subheading('Routing');
paragraph('Public routes: / (Register), /login (AuthMethod), /email-password, /email-otp, /phone-login, /verify-otp, /verify-phone-otp, /set-password, /forgot-password, /reset-otp, /reset-password.');
paragraph('Protected routes (wrapped in AuthGate): /dashboard, /profile, /settings.');
subheading('State and Services');
paragraph('services/authService.js exposes registerUser, verifyOTP, setPassword, loginWithPassword, forgotPassword, resendOTP, resetPassword, sendPhoneOTP, verifyPhoneOTP, token helpers and isAuthenticated (JWT expiry validation).');
paragraph('ToastProvider exposes showToast/success/error/info via context.');

// ---------- 5. BACKEND ARCHITECTURE ----------
heading('5. Backend Architecture and API Details');
subheading('Server and Routes');
paragraph('server.js configures Express, CORS (CLIENT_ORIGIN), JSON parsing, mounts /api/auth and exports the app for serverless use.');
paragraph('authRoutes.js exposes: POST /register, POST /verify-otp, POST /set-password, POST /login-password, POST /forgot-password, POST /resend-otp, POST /reset-password, POST /send-phone-otp, POST /verify-phone-otp, POST /google-login (REMOVED).');
subheading('Controllers');
paragraph('authController.js handles registration, OTP generation/verification, password set/reset, login, resend, phone OTP and (previously) Google login (REMOVED).');

// ---------- 6. DATABASE ----------
heading('6. Database Structure and Relationships');
subheading('User Model Fields');
table(
  [
    ['Field', 'Type / Purpose'],
    ['name', 'String, required'],
    ['email', 'String, unique, required'],
    ['phone', 'String, unique, sparse, required'],
    ['password', 'String, select:false (hashed)'],
    ['isEmailVerified', 'Boolean, default false'],
    ['isPhoneVerified', 'Boolean, default false'],
    ['isVerified', 'Boolean, default false'],
    ['otpHash', 'String, select:false (HMAC SHA-256)'],
    ['otpExpiresAt', 'Date'],
    ['otpPurpose', 'String enum'],
    ['otpAttempts', 'Number, default 0'],
    ['lastOtpSentAt', 'Date'],
    ['failedLoginAttempts', 'Number, default 0'],
    ['lockUntil', 'Date'],
    ['resetPasswordToken', 'String, select:false'],
    ['resetPasswordExpires', 'Date'],
    ['refreshToken', 'String, select:false'],
    ['isActive', 'Boolean, default true'],
  ],
  {}
);

// ---------- 7. AUTH FLOW ----------
heading('7. Authentication and Authorization Flow');
subheading('Registration Flow');
paragraph('User submits name/email/phone -> POST /api/auth/register -> OTP email sent -> POST /api/auth/verify-otp (purpose: email-verification) -> user sets password via POST /api/auth/set-password -> auto login via POST /api/auth/login-password.');
subheading('Login Flows');
paragraph('Email/Password: POST /api/auth/login-password -> returns accessToken (JWT, 15m).');
paragraph('Email OTP: POST /api/auth/resend-otp (purpose: email-login) -> POST /api/auth/verify-otp -> issues accessToken -> dashboard.');
paragraph('Phone OTP: POST /api/auth/send-phone-otp (purpose: phone-login) -> POST /api/auth/verify-phone-otp -> issues accessToken -> dashboard.');
subheading('Password Reset Flow');
paragraph('POST /api/auth/forgot-password -> POST /api/auth/verify-otp (purpose: password-reset, returns resetToken) -> POST /api/auth/reset-password -> auto login.');

// ---------- 8. FEATURES ----------
heading('8. All Major Features and Functionalities');
paragraph('Registration with email OTP and strong password policy.');
paragraph('Login with email/password, email OTP, phone OTP and Google Sign-In (REMOVED).');
paragraph('Forgot/reset password with OTP and single-use reset token.');
paragraph('Resend OTP with 30 second cooldown.');
paragraph('Dashboard with sidebar, logout confirmation modal.');
paragraph('Profile and Settings placeholder pages.');
paragraph('Toast notifications for success/error/info.'));

// ---------- 9. IMPORTANT FILES ----------
heading('9. Important Files and Their Explanations');
subheading('Frontend');
table(
  [
    ['File', 'Purpose'],
    ['src/main.jsx', 'React entry; StrictMode + App'],
    ['src/App.jsx', 'Routes, AuthGate, protected layout'],
    ['src/services/authService.js', 'API client, token storage, JWT validation'],
    ['src/Pages/Register.jsx', 'Registration + Google (REMOVED) + email/password'],
    ['src/Pages/Dashboard.jsx', 'Protected dashboard + logout modal'],
  ],
  {}
);
subheading('Backend');
table(
  [
    ['File', 'Purpose'],
    ['server.js', 'Express app, exports for serverless'],
    ['api/index.js', 'Vercel serverless handler'],
    ['routes/authRoutes.js', 'Auth endpoints'],
    ['controllers/authController.js', 'Auth business logic'],
    ['models/User.js', 'User schema'],
    ['config/db.js', 'MongoDB connection via MONGO_URI'],
  ],
  {}
);

// ---------- 10. INSTALLATION ----------
heading('10. Installation and Setup Instructions');
paragraph('Clone the repository and install dependencies for backend and frontend.');
subheading('Backend');
codeBlock('cd backend\nnpm install\nnpm run dev   # or npm start');
subheading('Frontend');
codeBlock('cd frontend\nnpm install\nnpm run dev');

// ---------- 11. ENV VARS ----------
heading('11. Environment Variables Required');
subheading('Frontend (.env)');
table(
  [
    ['Variable', 'Description'],
    ['VITE_API_BASE_URL', 'Backend API base URL (e.g. http://localhost:5000/api/auth)'],
    ['VITE_GOOGLE_CLIENT_ID', 'Google OAuth client ID (REMOVED)'],
    ['VITE_FIREBASE_*', 'Firebase config (REMOVED)'],
  ],
  {}
);
subheading('Backend (.env)');
table(
  [
    ['Variable', 'Description'],
    ['PORT', 'Server port (default 5000)'],
    ['MONGO_URI', 'MongoDB connection string'],
    ['EMAIL_USER', 'SMTP user for OTP emails'],
    ['EMAIL_PASS', 'SMTP password for OTP emails'],
    ['OTP_SECRET', 'HMAC secret for OTP hashing'],
    ['JWT_ACCESS_SECRET', 'JWT access secret'],
    ['JWT_REFRESH_SECRET', 'JWT refresh secret'],
    ['GOOGLE_CLIENT_ID', 'Google OAuth client ID (REMOVED)'],
    ['CLIENT_ORIGIN', 'Allowed CORS origin (default http://localhost:5173)'],
  ],
  {}

// ---------- 12. RUN LOCALLY ----------
heading('12. How to Run the Project Locally');
paragraph('Start MongoDB locally, then start backend (npm run dev) and frontend (npm run dev).');
codeBlock('Backend:  http://localhost:5000\nFrontend: http://localhost:5173');

// ---------- 13. API ----------
heading('13. API Documentation');
subheading('Endpoints');
table(
  [
    ['Method', 'Endpoint', 'Purpose'],
    ['POST', '/api/auth/register', 'Register user, send OTP'],
    ['POST', '/api/auth/verify-otp', 'Verify OTP / reset / login'],
    ['POST', '/api/auth/set-password', 'Set password after verification'],
    ['POST', '/api/auth/login-password', 'Login with email/password'],
    ['POST', '/api/auth/forgot-password', 'Send reset OTP'],
    ['POST', '/api/auth/resend-otp', 'Resend OTP'],
    ['POST', '/api/auth/reset-password', 'Reset password with token'],
    ['POST', '/api/auth/send-phone-otp', 'Send phone OTP'],
    ['POST', '/api/auth/verify-phone-otp', 'Verify phone OTP'],
    ['POST', '/api/auth/google-login', 'Google login (REMOVED)'],
  ],
  {}
);

// ---------- 14. TEST / BUILD ----------
heading('14. Testing and Build Instructions');
paragraph('Frontend lint: npx oxlint');
paragraph('Frontend build: npm run build');
paragraph('Backend syntax check: node --check <file>');
spacer();

// ---------- 15. KNOWN ISSUES ----------
heading('15. Known Issues and Limitations');
paragraph('No automated test suite is configured yet.');
paragraph('Database connection currently defaults to local MongoDB unless MONGO_URI is set.');
paragraph('SMS delivery for phone OTP requires an external provider (not configured).');
paragraph('No backend auth middleware/routes beyond auth endpoints yet.');

// ---------- 16. FUTURE ----------
heading('16. Future Improvements');
paragraph('Add backend auth middleware for protected routes.');
paragraph('Add refresh token rotation.');
paragraph('Add automated tests (unit/integration).');
paragraph('Add profile/settings APIs.');

// close doc
const totalPages = doc.getNumberOfPages();
pageNumberFooter(totalPages);
doc.end();

doc.on('end', () => {
  console.log('PDF_GENERATED', OUTPUT, 'pages:', totalPages);
});
doc.on('error', (err) => { console.error('PDF_ERROR', err); process.exit(1); });
