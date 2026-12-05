
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { resendOTP } from '../services/authService'
import { useToast } from '../context/useToast'
import { Mail, ArrowLeft, ShieldCheck } from 'lucide-react'

import { AuthLayout } from '../Components/AuthLayout'

const EmailOTP = () => {
  const navigate = useNavigate()
  const toast = useToast()

  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSendOTP = async (e) => {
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

      const purpose = 'email-login'

      const { response, data } = await resendOTP({
        email: normalizedEmail,
        purpose
      })

      if (!response.ok) {
        const errorMessage = data?.message || 'Unable to send OTP'
        setError(errorMessage)
        toast.error(errorMessage)
        return
      }

      toast.success(data?.message || 'OTP sent successfully')

      navigate('/verify-otp', {
        state: {
          email: normalizedEmail,
          purpose
        }
      })

    } catch (err) {
      console.error('Send OTP Error:', err)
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
        onClick={() => navigate('/login')}
        className="mb-7 flex items-center gap-2 text-text-secondary transition-all duration-200 hover:-translate-x-0.5 hover:text-primary"
      >
        <ArrowLeft size={18} />
        Back
      </button>

      <div className="text-center">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary shadow-inner">
          <ShieldCheck size={32} />
        </div>

        <h1 className="font-display text-3xl font-bold tracking-tight text-text">
          Login with Email OTP
        </h1>

        <p className="mt-2 text-sm text-text-secondary sm:text-base">
          Enter your email to receive a verification code
        </p>
      </div>

      <form onSubmit={handleSendOTP} className="mt-8">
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
            placeholder="Enter your email"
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
          {loading ? 'Sending OTP...' : 'Send OTP'}
        </button>
      </form>
    </AuthLayout>
  )
}

export default EmailOTP
