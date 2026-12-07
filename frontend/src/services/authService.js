
const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL || 'https://auth-system-bd.onrender.com/api/auth'
).replace(/\/$/, '')

// Common API request function
const request = async (path, { method = 'POST', body } = {}) => {
  try {
    const response = await fetch(`${API_BASE_URL}${path}`, {
      method,
      headers: {
        'Content-Type': 'application/json'
      },
      ...(body !== undefined && {
        body: JSON.stringify(body)
      })
    })

    let data = null

    try {
      data = await response.json()
    } catch {
      data = null
    }

    return { response, data }

  } catch (error) {
    console.error(`API Request Error (${path}):`, error)
    throw error
  }
}

// Register User
export const registerUser = (payload) =>
  request('/register', { body: payload })

// Verify OTP
export const verifyOTP = (payload) =>
  request('/verify-otp', { body: payload })

// Set Password
export const setPassword = (payload) =>
  request('/set-password', { body: payload })

// Login with Password
export const loginWithPassword = (payload) =>
  request('/login-password', { body: payload })

// Forgot Password
export const forgotPassword = (payload) =>
  request('/forgot-password', { body: payload })

// Resend OTP
export const resendOTP = (payload) =>
  request('/resend-otp', { body: payload })

// Reset Password
export const resetPassword = (payload) =>
  request('/reset-password', { body: payload })

// Send Phone OTP
export const sendPhoneOTP = (payload) =>
  request('/send-phone-otp', { body: payload })

// Verify Phone OTP
export const verifyPhoneOTP = (payload) =>
  request('/verify-phone-otp', { body: payload })

// Access Token Helpers
export const getAccessToken = () =>
  sessionStorage.getItem('accessToken')

export const setAccessToken = (token) => {
  if (!token) {
    throw new Error('Access token is required')
  }

  sessionStorage.setItem('accessToken', token)
}

export const clearAccessToken = () =>
  sessionStorage.removeItem('accessToken')

// Check Authentication
export const isAuthenticated = () => {
  const token = getAccessToken()

  if (!token) return false

  try {
    const parts = token.split('.')

    if (parts.length !== 3) return false

    const payloadBase64 = parts[1]
      .replace(/-/g, '+')
      .replace(/_/g, '/')

    const payload = JSON.parse(
      atob(
        payloadBase64 +
        '='.repeat((4 - (payloadBase64.length % 4)) % 4)
      )
    )

    if (!payload.exp) return false

    // JWT expiration is in seconds
    return payload.exp > Date.now() / 1000

  } catch (error) {
    console.error('Token Validation Error:', error)
    return false
  }
}
