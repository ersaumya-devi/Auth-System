
const User = require('../models/User')
const nodemailer = require('nodemailer')
const crypto = require('crypto')
const jwt = require('jsonwebtoken')
const bcrypt = require('bcryptjs')

// ========================================
// EMAIL TRANSPORTER
// ========================================


const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 465,
  secure: true,
  auth: {
    user: (process.env.EMAIL_USER || "").trim(),
    pass: (process.env.EMAIL_PASS || "").replace(/\s+/g, "")
  },
  connectionTimeout: 15000,
  greetingTimeout: 15000,
  socketTimeout: 20000
});

// ========================================
// HELPER: GENERATE OTP
// ========================================

const generateOTP = () => {
  const otp = crypto.randomInt(100000, 1000000).toString()

  const otpHash = crypto
    .createHmac('sha256', process.env.OTP_SECRET)
    .update(otp)
    .digest('hex')

  return { otp, otpHash }
}

// ========================================
// HELPER: GENERATE ACCESS TOKEN
// ========================================

const generateAccessToken = (userId) => {
  if (!process.env.JWT_ACCESS_SECRET) {
    throw new Error('JWT_ACCESS_SECRET is missing')
  }

  return jwt.sign(
    { userId },
    process.env.JWT_ACCESS_SECRET,
    { expiresIn: '15m' }
  )
}

// ========================================
// HELPER: SEND OTP EMAIL
// ========================================


const sendOTPEmail = async (email, name, otp, purpose) => {
  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
    throw new Error("EMAIL_USER or EMAIL_PASS missing in .env");
  }

  const isPasswordReset = purpose === 'password-reset';

  try {
    const info = await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: email,
      subject: isPasswordReset
        ? 'Password Reset OTP'
        : 'Email Verification OTP',
      text: `Hello ${name},

Your OTP is: ${otp}

This OTP is valid for 5 minutes.

Please do not share this OTP with anyone.`
    });

    console.log("OTP EMAIL SENT:", info.messageId);
    return info;

  } catch (error) {
    console.error("ACTUAL SMTP ERROR:", {
      code: error.code,
      command: error.command,
      response: error.response,
      message: error.message
    });

    throw error;
  }
};

// =======================================
// 1. REGISTER USER
// ========================================

const registerUser = async (req, res) => {
  try {
    let { name, email, phone } = req.body

    if (!name || !email || !phone) {
      return res.status(400).json({
        message: 'Please fill all the fields'
      })
    }

    name = name.trim()
    email = email.trim().toLowerCase()
    phone = phone.trim()

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!emailRegex.test(email)) {
      return res.status(400).json({
        message: 'Please enter a valid email address'
      })
    }

    if (!/^\d{10}$/.test(phone)) {
      return res.status(400).json({
        message: 'Please enter a valid 10-digit phone number'
      })
    }

    const existingUser = await User.findOne({
      $or: [{ email }, { phone }]
    })

    if (existingUser) {
      if (
        existingUser.email === email &&
        existingUser.phone === phone &&
        !existingUser.isEmailVerified
      ) {
        const { otp, otpHash } = generateOTP()

        existingUser.otpHash = otpHash
        existingUser.otpExpiresAt = new Date(Date.now() + 5 * 60 * 1000)
        existingUser.otpPurpose = 'email-verification'
        existingUser.otpAttempts = 0
        existingUser.lastOtpSentAt = new Date()

        await existingUser.save()

        try {
          await sendOTPEmail(
            email,
            existingUser.name,
            otp,
            'email-verification'
          )
        } catch (emailError) {
          console.error('Registration Email Error:', emailError)

          return res.status(500).json({
            message: 'Unable to send OTP email. Please check email configuration.'
          })
        }

        return res.status(200).json({
          message: 'Registration already started. Verification OTP resent.',
          user: {
            id: existingUser._id,
            name: existingUser.name,
            email: existingUser.email,
            phone: existingUser.phone
          }
        })
      }

      return res.status(409).json({
        message: 'Email or phone number already registered'
      })
    }

    const { otp, otpHash } = generateOTP()

    const newUser = await User.create({
      name,
      email,
      phone,
      otpHash,
      otpExpiresAt: new Date(Date.now() + 5 * 60 * 1000),
      otpPurpose: 'email-verification',
      otpAttempts: 0,
      lastOtpSentAt: new Date()
    })

    try {
      await sendOTPEmail(
        email,
        name,
        otp,
        'email-verification'
      )
    } catch (emailError) {
      console.error('Registration Email Error:', emailError)

      await User.findByIdAndDelete(newUser._id)

      return res.status(500).json({
        message: 'Unable to send OTP email. Please check email configuration.'
      })
    }

    return res.status(201).json({
      message: 'Registration successful. OTP sent to your email.',
      user: {
        id: newUser._id,
        name: newUser.name,
        email: newUser.email,
        phone: newUser.phone
      }
    })

  } catch (error) {
    console.error('Registration Error:', error)

    if (error.code === 11000) {
      return res.status(409).json({
        message: 'Email or phone number already registered'
      })
    }

    return res.status(500).json({
      message: 'Internal server error'
    })
  }
}

// ========================================
// 2. VERIFY OTP
// ========================================

const verifyOTP = async (req, res) => {
  try {
    const { email, otp, purpose } = req.body

    if (!email || !otp) {
      return res.status(400).json({
        message: 'Email and OTP are required'
      })
    }

    if (!/^\d{6}$/.test(String(otp))) {
      return res.status(400).json({
        message: 'Please enter a valid 6-digit OTP'
      })
    }

    const normalizedEmail = email.trim().toLowerCase()
    const otpPurpose = purpose || 'email-verification'

    const user = await User.findOne({
      email: normalizedEmail
    }).select('+otpHash')

    if (!user) {
      return res.status(404).json({
        message: 'User not found'
      })
    }

    if (
      otpPurpose === 'email-verification' &&
      user.isEmailVerified
    ) {
      return res.status(400).json({
        message: 'Email is already verified'
      })
    }

    if (user.otpPurpose !== otpPurpose) {
      return res.status(400).json({
        message: 'Invalid OTP purpose'
      })
    }

    if (!user.otpHash || !user.otpExpiresAt) {
      return res.status(400).json({
        message: 'Please request a new OTP'
      })
    }

    if (user.otpExpiresAt < new Date()) {
      return res.status(400).json({
        message: 'OTP has expired. Please request a new OTP'
      })
    }

    if (user.otpAttempts >= 5) {
      return res.status(429).json({
        message: 'Maximum OTP attempts reached. Please request a new OTP'
      })
    }

    const hashedOTP = crypto
      .createHmac('sha256', process.env.OTP_SECRET)
      .update(String(otp))
      .digest('hex')

    const isOTPValid = crypto.timingSafeEqual(
      Buffer.from(hashedOTP, 'hex'),
      Buffer.from(user.otpHash, 'hex')
    )

    if (!isOTPValid) {
      user.otpAttempts += 1
      await user.save()

      return res.status(400).json({
        message: 'Invalid OTP'
      })
    }

    // Password reset OTP
    if (otpPurpose === 'password-reset') {
      const resetToken = crypto.randomBytes(32).toString('hex')

      user.resetPasswordToken = resetToken
      user.resetPasswordExpires = new Date(
        Date.now() + 60 * 60 * 1000
      )

      user.otpHash = undefined
      user.otpExpiresAt = undefined
      user.otpPurpose = undefined
      user.otpAttempts = 0

      await user.save()

      return res.status(200).json({
        message: 'OTP verified successfully. Please reset your password.',
        resetToken
      })
    }

    // OTP login purposes: issue application access token after successful verification
    if (
      otpPurpose === 'email-login' ||
      otpPurpose === 'phone-login'
    ) {
      const accessToken = generateAccessToken(user._id)

      return res.status(200).json({
        message: 'Login successful',
        accessToken,
        user: {
          id: user._id,
          name: user.name,
          email: user.email
        }
      })
    }

    // Email verification
    user.isEmailVerified = true
    user.otpHash = undefined
    user.otpExpiresAt = undefined
    user.otpPurpose = undefined
    user.otpAttempts = 0

    await user.save()

    return res.status(200).json({
      message: 'Email verified successfully. Now set your password.'
    })

  } catch (error) {
    console.error('OTP Verification Error:', error)

    return res.status(500).json({
      message: 'Internal server error'
    })
  }
}

// ========================================
// 3. SET PASSWORD
// ========================================

const setPassword = async (req, res) => {
  try {
    const { email, password, confirmPassword } = req.body

    if (!email || !password || !confirmPassword) {
      return res.status(400).json({
        message: 'Please fill all the fields'
      })
    }

    if (password.length < 8) {
      return res.status(400).json({
        message: 'Password must be at least 8 characters'
      })
    }

    if (password !== confirmPassword) {
      return res.status(400).json({
        message: 'Passwords do not match'
      })
    }

    const user = await User.findOne({
      email: email.trim().toLowerCase()
    }).select('+password')

    if (!user) {
      return res.status(404).json({
        message: 'User not found'
      })
    }

    if (!user.isEmailVerified) {
      return res.status(403).json({
        message: 'Please verify your email first'
      })
    }

    if (user.password) {
      return res.status(400).json({
        message: 'Password already created'
      })
    }

    user.password = await bcrypt.hash(password, 12)

    await user.save()

    return res.status(200).json({
      message: 'Password created successfully'
    })

  } catch (error) {
    console.error('Set Password Error:', error)

    return res.status(500).json({
      message: 'Internal server error'
    })
  }
}

// ========================================
// 4. LOGIN WITH PASSWORD
// ========================================

const loginWithPassword = async (req, res) => {
  try {
    const { email, password } = req.body

    if (!email || !password) {
      return res.status(400).json({
        message: 'Email and password are required'
      })
    }

    const user = await User.findOne({
      email: email.trim().toLowerCase()
    }).select('+password')

    if (!user) {
      return res.status(401).json({
        message: 'Invalid email or password'
      })
    }

    if (!user.isEmailVerified) {
      return res.status(403).json({
        message: 'Please verify your email first'
      })
    }

    if (!user.password) {
      return res.status(400).json({
        message: 'Please create your password first'
      })
    }

    const isPasswordValid = await bcrypt.compare(
      password,
      user.password
    )

    if (!isPasswordValid) {
      return res.status(401).json({
        message: 'Invalid email or password'
      })
    }

    const accessToken = generateAccessToken(user._id)

    return res.status(200).json({
      message: 'Login successful',
      accessToken,
      user: {
        id: user._id,
        name: user.name,
        email: user.email
      }
    })

  } catch (error) {
    console.error('Password Login Error:', error)

    return res.status(500).json({
      message: 'Internal server error'
    })
  }
}

// ========================================
// 5. FORGOT PASSWORD
// ========================================

const forgotPassword = async (req, res) => {
  try {
    const { email } = req.body

    if (!email) {
      return res.status(400).json({
        message: 'Email is required'
      })
    }

    const normalizedEmail = email.trim().toLowerCase()

    const user = await User.findOne({
      email: normalizedEmail
    }).select('+otpHash')

    // Generic response to avoid revealing which emails are registered
    if (!user) {
      return res.status(200).json({
        message: 'If that email is registered, a reset OTP has been sent.'
      })
    }

    const { otp, otpHash } = generateOTP()

    user.otpHash = otpHash
    user.otpExpiresAt = new Date(Date.now() + 5 * 60 * 1000)
    user.otpPurpose = 'password-reset'
    user.otpAttempts = 0
    user.lastOtpSentAt = new Date()

    await user.save()

    try {
      await sendOTPEmail(
        normalizedEmail,
        user.name,
        otp,
        'password-reset'
      )
    } catch (emailError) {
      console.error('Forgot Password Email Error:', emailError)

      return res.status(500).json({
        message: 'Unable to send reset OTP email'
      })
    }

    return res.status(200).json({
      message: 'Reset OTP sent to your email'
    })

  } catch (error) {
    console.error('Forgot Password Error:', error)

    return res.status(500).json({
      message: 'Internal server error'
    })
  }
}

// ========================================
// 6. RESEND OTP
// ========================================

const resendOTP = async (req, res) => {
  try {
    const { email, purpose } = req.body

    if (!email) {
      return res.status(400).json({
        message: 'Email is required'
      })
    }

    const normalizedEmail = email.trim().toLowerCase()
    const otpPurpose = purpose || 'email-verification'

    const user = await User.findOne({
      email: normalizedEmail
    }).select('+otpHash')

    if (!user) {
      return res.status(404).json({
        message: 'User not found'
      })
    }

    if (
      otpPurpose === 'email-verification' &&
      user.isEmailVerified
    ) {
      return res.status(400).json({
        message: 'Email is already verified'
      })
    }

    if (
      !['email-verification', 'password-reset'].includes(otpPurpose)
    ) {
      return res.status(400).json({
        message: 'Invalid OTP purpose'
      })
    }

    const { otp, otpHash } = generateOTP()

    user.otpHash = otpHash
    user.otpExpiresAt = new Date(Date.now() + 5 * 60 * 1000)
    user.otpPurpose = otpPurpose
    user.otpAttempts = 0
    user.lastOtpSentAt = new Date()

    await user.save()

    try {
      await sendOTPEmail(
        normalizedEmail,
        user.name,
        otp,
        otpPurpose
      )
    } catch (emailError) {
      console.error('Resend OTP Email Error:', emailError)

      return res.status(500).json({
        message: 'Unable to send OTP email'
      })
    }

    return res.status(200).json({
      message: 'OTP sent successfully'
    })

  } catch (error) {
    console.error('Resend OTP Error:', error)

    return res.status(500).json({
      message: 'Internal server error'
    })
  }
}

// ========================================
// 7. RESET PASSWORD
// ========================================

const resetPassword = async (req, res) => {
  try {
    const {
      email,
      resetToken,
      password,
      confirmPassword
    } = req.body

    if (!email || !resetToken || !password || !confirmPassword) {
      return res.status(400).json({
        message: 'Please fill all the fields'
      })
    }

    if (password.length < 8) {
      return res.status(400).json({
        message: 'Password must be at least 8 characters'
      })
    }

    if (password !== confirmPassword) {
      return res.status(400).json({
        message: 'Passwords do not match'
      })
    }

    const normalizedEmail = email.trim().toLowerCase()

    const user = await User.findOne({
      email: normalizedEmail
    }).select('+password +resetPasswordToken')

    if (!user) {
      return res.status(404).json({
        message: 'User not found'
      })
    }

    if (!user.resetPasswordToken || !user.resetPasswordExpires) {
      return res.status(400).json({
        message: 'Please verify your OTP again'
      })
    }

    if (user.resetPasswordExpires < new Date()) {
      return res.status(400).json({
        message: 'Reset session expired. Please request a new OTP.'
      })
    }

    if (user.resetPasswordToken !== resetToken) {
      return res.status(400).json({
        message: 'Invalid reset token'
      })
    }

    user.password = await bcrypt.hash(password, 12)

    user.resetPasswordToken = undefined
    user.resetPasswordExpires = undefined

    await user.save()

    return res.status(200).json({
      message: 'Password reset successfully'
    })

  } catch (error) {
    console.error('Reset Password Error:', error)

    return res.status(500).json({
      message: 'Internal server error'
    })
  }
}

// ========================================
// SEND PHONE OTP
// ========================================

const sendPhoneOTP = async (req, res) => {
  try {
    const { phone, purpose } = req.body

    if (!phone) {
      return res.status(400).json({
        message: 'Phone number is required'
      })
    }

    const normalizedPhone = phone.trim()

    if (!/^\d{10}$/.test(normalizedPhone)) {
      return res.status(400).json({
        message: 'Please enter a valid 10-digit phone number'
      })
    }

    const user = await User.findOne({
      phone: normalizedPhone
    }).select('+otpHash')

    if (!user) {
      return res.status(404).json({
        message: 'User not found'
      })
    }

    const { otp, otpHash } = generateOTP()

    user.otpHash = otpHash
    user.otpExpiresAt = new Date(Date.now() + 5 * 60 * 1000)
    user.otpPurpose = purpose || 'phone-login'
    user.otpAttempts = 0
    user.lastOtpSentAt = new Date()

    await user.save()

    return res.status(200).json({
      message: 'OTP sent successfully'
    })

  } catch (error) {
    console.error('Send Phone OTP Error:', error)

    return res.status(500).json({
      message: 'Internal server error'
    })
  }
}

// ========================================
// VERIFY PHONE OTP
// ========================================

const verifyPhoneOTP = async (req, res) => {
  try {
    const { phone, otp, purpose } = req.body

    if (!phone || !otp) {
      return res.status(400).json({
        message: 'Phone number and OTP are required'
      })
    }

    if (!/^\d{6}$/.test(String(otp))) {
      return res.status(400).json({
        message: 'Please enter a valid 6-digit OTP'
      })
    }

    const normalizedPhone = phone.trim()
    const otpPurpose = purpose || 'phone-login'

    const user = await User.findOne({
      phone: normalizedPhone
    }).select('+otpHash')

    if (!user) {
      return res.status(404).json({
        message: 'User not found'
      })
    }

    if (user.otpPurpose !== otpPurpose) {
      return res.status(400).json({
        message: 'Invalid OTP purpose'
      })
    }

    if (!user.otpHash || !user.otpExpiresAt) {
      return res.status(400).json({
        message: 'Please request a new OTP'
      })
    }

    if (user.otpExpiresAt < new Date()) {
      return res.status(400).json({
        message: 'OTP has expired. Please request a new OTP'
      })
    }

    if (user.otpAttempts >= 5) {
      return res.status(429).json({
        message: 'Maximum OTP attempts reached. Please request a new OTP'
      })
    }

    const hashedOTP = crypto
      .createHmac('sha256', process.env.OTP_SECRET)
      .update(String(otp))
      .digest('hex')

    const isOTPValid = crypto.timingSafeEqual(
      Buffer.from(hashedOTP, 'hex'),
      Buffer.from(user.otpHash, 'hex')
    )

    if (!isOTPValid) {
      user.otpAttempts += 1
      await user.save()

      return res.status(400).json({
        message: 'Invalid OTP'
      })
    }

    if (otpPurpose === 'phone-verification') {
      user.isPhoneVerified = true
      user.otpHash = undefined
      user.otpExpiresAt = undefined
      user.otpPurpose = undefined
      user.otpAttempts = 0

      await user.save()

      return res.status(200).json({
        message: 'Phone verified successfully'
      })
    }

    // phone-login: issue application access token after successful verification
    const accessToken = generateAccessToken(user._id)

    user.isPhoneVerified = true
    user.otpHash = undefined
    user.otpExpiresAt = undefined
    user.otpPurpose = undefined
    user.otpAttempts = 0

    await user.save()

    return res.status(200).json({
      message: 'Login successful',
      accessToken,
      user: {
        id: user._id,
        name: user.name,
        email: user.email
      }
    })

  } catch (error) {
    console.error('Verify Phone OTP Error:', error)

    return res.status(500).json({
      message: 'Internal server error'
    })
  }
}

// ========================================
// EXPORT ALL CONTROLLERS
// ========================================

module.exports = {
  registerUser,
  verifyOTP,
  setPassword,
  loginWithPassword,
  forgotPassword,
  resendOTP,
  resetPassword,
  sendPhoneOTP,
  verifyPhoneOTP
}
