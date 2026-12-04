
const mongoose = require('mongoose')

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
  match: /^[^\s@]+@[^\s@]+\.[^\s@]+$$/
    },

    phone: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      sparse: true,
    },

    password: {
      type: String,
      select: false
    },

    // Verification status
    isEmailVerified: {
      type: Boolean,
      default: false
    },

    isPhoneVerified: {
      type: Boolean,
      default: false
    },

    isVerified: {
      type: Boolean,
      default: false
    },

    // OTP security
    otpHash: {
      type: String,
      select: false
    },

    otpExpiresAt: {
      type: Date
    },

    otpPurpose: {
      type: String,
      enum: [
        'email-verification',
        'phone-verification',
        'email-login',
        'phone-login',
        'password-reset'
      ]
    },

    otpAttempts: {
      type: Number,
      default: 0
    },

    lastOtpSentAt: {
      type: Date
    },

    // Login security
    failedLoginAttempts: {
      type: Number,
      default: 0
    },

    lockUntil: {
      type: Date
    },

    // Reset token (password reset flow)
    resetPasswordToken: {
      type: String,
      select: false
    },

    resetPasswordExpires: {
      type: Date
    },

    // Refresh token
    refreshToken: {
      type: String,
      select: false
    },

    isActive: {
      type: Boolean,
      default: true
    }
  },
  {
    timestamps: true
  }
)

const User = mongoose.model('User', userSchema)

module.exports = User
