
import { useEffect } from 'react'
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useNavigate,
  Outlet
} from 'react-router-dom'

import { isAuthenticated } from './services/authService'
import { ToastProvider } from './Components/Toast'

// Pages
import Register from './Pages/Register'
import AuthMethod from './Pages/AuthMethod'
import PhoneLogin from './Pages/PhoneLogin'
import EmailPassword from './Pages/EmailPassword'
import EmailOTP from './Pages/EmailOTP'
import VerifyOTP from './Pages/VerifyOTP'
import Dashboard from './Pages/Dashboard'
import VerifyPhoneOTP from './Pages/VerifyPhoneOTP'
import ForgotPassword from './Pages/ForgotPassword'
import ResetOTP from './Pages/ResetOTP'
import SetPassword from './Pages/SetPassword'
import ResetPassword from './Pages/ResetPassword'
import Profile from './Pages/Profile'
import Settings from './Pages/Settings'

// Auth Gate
const AuthGate = () => {
  const navigate = useNavigate()

  useEffect(() => {
    if (isAuthenticated()) {
      navigate('/dashboard', { replace: true })
    }
  }, [navigate])

  return <Outlet />
}

function App() {
  return (
    <BrowserRouter>
      <ToastProvider>

        <Routes>

          {/* Register Page */}
          <Route
            path="/"
            element={<Register />}
          />

          {/* Login Method Selection */}
          <Route
            path="/login"
            element={<AuthMethod />}
          />


          {/* Email Password Login */}
          <Route
            path="/email-password"
            element={<EmailPassword />}
          />

          {/* Email OTP Login */}
          <Route
            path="/email-otp"
            element={<EmailOTP />}
          />

          {/* Phone Login */}
          <Route
            path="/phone-login"
            element={<PhoneLogin />}
          />

          {/* OTP Verification */}
          <Route
            path="/verify-otp"
            element={<VerifyOTP />}
          />

          <Route
            path="/verify-phone-otp"
            element={<VerifyPhoneOTP />}
          />

          {/* Set Password */}
          <Route
            path="/set-password"
            element={<SetPassword />}
          />

          {/* Forgot Password */}
          <Route
            path="/forgot-password"
            element={<ForgotPassword />}
          />

          <Route
            path="/reset-otp"
            element={<ResetOTP />}
          />

          <Route
            path="/reset-password"
            element={<ResetPassword />}
          />

          {/* Dashboard */}
          <Route
            element={<AuthGate />}
          >
            <Route
              path="/dashboard"
              element={<Dashboard />}
            />

            <Route
              path="/profile"
              element={<Profile />}
            />

            <Route
              path="/settings"
              element={<Settings />}
            />
          </Route>

          {/* Old Login URL Redirect */}
          <Route
            path="/Auth"
            element={<Navigate to="/login" replace />}
          />

          {/* Unknown Routes */}
          <Route
            path="*"
            element={<Navigate to="/" replace />}
          />

        </Routes>

      </ToastProvider>
    </BrowserRouter>
  )
}

export default App
