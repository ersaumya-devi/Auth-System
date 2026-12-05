
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { forgotPassword } from '../../src/services/authService'
import { useToast } from '../../src/context/useToast'
import { Mail, ArrowLeft, KeyRound } from 'lucide-react'

import { AuthLayout } from '../Components/AuthLayout'

const ForgotPassword = () => {
  const navigate = useNavigate()
  const toast = useToast()

  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()

    const normalizedEmail = email.trim().toLowerCase()

    if (!normalizedEmail) {
      setError('Please enter your email')
      return
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!emailRegex.test(normalizedEmail)) {
      setError('Please enter a valid email address')
      return
    }

    try {
      setLoading(true)
      setError('')

      const { response, data } = await forgotPassword({
        email: normalizedEmail
      })

      if (!response.ok) {
        const errorMessage = data?.message || 'Failed to send reset OTP'
        setError(errorMessage)
        toast.error(errorMessage)
        return
      }

      toast.success(data?.message || 'Reset OTP sent to your email')

      navigate('/reset-otp', {
        state: {
          email: normalizedEmail,
          purpose: 'password-reset'
        }
      })

    } catch (err) {
      console.error('Forgot Password Error:', err)
      setError('Backend connection failed')
      toast.error('Backend connection failed')
    } finally {
      setLoading(false)
    }
  }

  const inputClasses = 'input-field-icon'

  const errorClasses = 'error-text'

  return (
    <AuthLayout>
      <button
        type="button"
        onClick={() => navigate('/email-password')}
        className="mb-7 flex items-center gap-2 text-text-secondary transition-all duration-200 hover:-translate-x-0.5 hover:text-primary"
      >
        <ArrowLeft size={18} />
        Back to Login
      </button>

      <div className="text-center">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary shadow-inner">
          <KeyRound size={32} />
        </div>

        <h1 className="font-display text-3xl font-bold tracking-tight text-text">
          Forgot Password?
        </h1>

        <p className="mt-2 text-sm text-text-secondary sm:text-base">
          Enter your registered email to receive a password reset OTP.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="mt-8">
        <label htmlFor="email" className="label">
          Email Address
        </label>

        <div className="relative">
          <Mail
            size={19}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted"
          />

          <input
            id="email"
            type="email"
            placeholder="Enter your registered email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value)
              setError('')
            }}
            className={inputClasses}
            autoComplete="email"
          />
        </div>

        {error && <p className={errorClasses}>{error}</p>}

        <button
          type="submit"
          disabled={loading}
          className="btn-primary-lg mt-6"
        >
          {loading ? 'Sending OTP...' : 'Send Reset OTP'}
        </button>
      </form>

      <p className="mt-8 text-center text-xs text-text-muted">
        We will send a verification code to your registered email.
      </p>
    </AuthLayout>
  )
}

export default ForgotPassword
