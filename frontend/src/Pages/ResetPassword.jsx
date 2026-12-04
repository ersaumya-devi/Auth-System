
import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import {
  resetPassword,
  loginWithPassword,
  setAccessToken
} from '../services/authService'
import { useToast } from '../context/useToast'

const ResetPassword = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const toast = useToast()

  const email = location.state?.email || ''
  const resetToken = location.state?.resetToken || ''

  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const validatePasswordStrength = (pwd) => {
    if (pwd.length < 8) {
      return 'Password must be at least 8 characters'
    }

    if (!/[A-Z]/.test(pwd)) {
      return 'Password must contain an uppercase letter'
    }

    if (!/[a-z]/.test(pwd)) {
      return 'Password must contain a lowercase letter'
    }

    if (!/[0-9]/.test(pwd)) {
      return 'Password must contain a number'
    }

    if (!/[^A-Za-z0-9]/.test(pwd)) {
      return 'Password must contain a special character'
    }

    return ''
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (loading) return

    if (!email || !resetToken) {
      toast.error('Reset session expired. Please verify OTP again.')
      navigate('/forgot-password')
      return
    }

    const strengthError = validatePasswordStrength(password)

    if (strengthError) {
      setError(strengthError)
      return
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match')
      return
    }

    try {
      setLoading(true)
      setError('')

      // Send resetToken instead of OTP
      const { response, data } = await resetPassword({
        email,
        resetToken,
        password,
        confirmPassword
      })

      if (!response.ok) {
        const message = data?.message || 'Password reset failed'
        setError(message)
        toast.error(message)
        return
      }

      toast.success('Password reset successfully!')

      // Login automatically after password reset
      const loginResponse = await loginWithPassword({
        email,
        password
      })

      if (!loginResponse.response.ok) {
        toast.error('Password reset successful. Please login again.')
        navigate('/email-password')
        return
      }

      const accessToken = loginResponse.data?.accessToken

      if (!accessToken) {
        toast.error('Please login again to continue.')
        navigate('/email-password')
        return
      }

      setAccessToken(accessToken)

      navigate('/dashboard', { replace: true })

    } catch (error) {
      console.error('Reset Password Error:', error)
      setError('Backend connection failed')
      toast.error('Backend connection failed')
    } finally {
      setLoading(false)
    }
  }

  const passwordField = (
    value,
    onChange,
    placeholder,
    show,
    onToggle
  ) => (
    <div className="relative">
      <input
        type={show ? 'text' : 'password'}
        placeholder={placeholder}
        value={value}
        onChange={(e) => {
          onChange(e.target.value)
          setError('')
        }}
        className="w-full border p-3 rounded-lg mb-4 pr-16"
        disabled={loading}
        autoComplete="new-password"
      />

      <button
        type="button"
        onClick={onToggle}
        disabled={loading}
        className="absolute right-3 top-3 text-gray-500"
      >
        {show ? 'Hide' : 'Show'}
      </button>
    </div>
  )

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100">
      <div className="bg-white p-10 rounded-2xl shadow-xl w-full max-w-md">

        <h1 className="text-3xl font-bold text-center mb-2">
          Reset Your Password
        </h1>

        <p className="text-gray-500 text-center mb-8">
          Enter a new password for your account
        </p>

        {error && (
          <p className="text-red-500 text-sm text-center mb-4">
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit}>
          {passwordField(
            password,
            setPassword,
            'Enter New Password',
            showPassword,
            () => setShowPassword((s) => !s)
          )}

          {passwordField(
            confirmPassword,
            setConfirmPassword,
            'Confirm Password',
            showConfirmPassword,
            () => setShowConfirmPassword((s) => !s)
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white p-3 rounded-lg disabled:opacity-50"
          >
            {loading ? 'Resetting...' : 'Reset Password'}
          </button>
        </form>

      </div>
    </div>
  )
}

export default ResetPassword
