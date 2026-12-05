
import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import {
  resetPassword,
  loginWithPassword,
  setAccessToken
} from '../services/authService'
import { useToast } from '../context/useToast'

import { AuthLayout } from '../Components/AuthLayout'
import { ShieldCheck } from 'lucide-react'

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
    <div className="relative mb-4">
      <input
        type={show ? 'text' : 'password'}
        placeholder={placeholder}
        value={value}
        onChange={(e) => {
          onChange(e.target.value)
          setError('')
        }}
        className="input-field w-full rounded-xl border border-secondary bg-surface-soft py-3.5 pr-14 text-text placeholder:text-text-muted shadow-sm outline-none transition-all duration-200 focus:border-primary focus:bg-surface focus:ring-4 focus:ring-primary/10 disabled:cursor-not-allowed disabled:opacity-60"
        disabled={loading}
        autoComplete="new-password"
      />

      <button
        type="button"
        onClick={onToggle}
        disabled={loading}
        className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-medium text-text-secondary transition-colors hover:text-primary disabled:cursor-not-allowed disabled:opacity-60"
      >
        {show ? 'Hide' : 'Show'}
      </button>
    </div>
  )

  const errorClasses = 'error-text'

  return (
    <AuthLayout>
      <div className="text-center">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary shadow-inner">
          <ShieldCheck size={32} />
        </div>

        <h1 className="font-display text-3xl font-bold tracking-tight text-text">
          Reset Your Password
        </h1>

        <p className="mt-2 text-sm text-text-secondary sm:text-base">
          Enter a new password for your account
        </p>
      </div>

      <form onSubmit={handleSubmit} className="mt-8">
        {error && <p className={errorClasses}>{error}</p>}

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
          className="btn-primary-lg mt-6"
        >
          {loading ? 'Resetting...' : 'Reset Password'}
        </button>
      </form>
    </AuthLayout>
  )
}

export default ResetPassword
