
const express = require('express')
const router = express.Router()

const {
  registerUser,
  verifyOTP,
  setPassword,
  loginWithPassword,
  forgotPassword,
  resendOTP,
  resetPassword,
  sendPhoneOTP,
  verifyPhoneOTP
} = require('../controllers/authController')

router.post('/register', registerUser)
router.post('/verify-otp', verifyOTP)
router.post('/set-password', setPassword)
router.post('/login-password', loginWithPassword)
router.post('/forgot-password', forgotPassword)
router.post('/resend-otp', resendOTP)
router.post('/reset-password', resetPassword)

// Phone OTP
router.post('/send-phone-otp', sendPhoneOTP)
router.post('/verify-phone-otp', verifyPhoneOTP)

module.exports = router
