
import { useState, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { verifyOTP, resendOTP, setAccessToken } from '../services/authService'
import { useToast } from '../context/useToast'
import { ShieldCheck, ArrowLeft, Mail } from 'lucide-react'

import { AuthLayout } from '../Components/AuthLayout'

const VerifyOTP = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const toast = useToast()

  const email = location.state?.email || ''
  const purpose = location.state?.purpose || 'email-verification'

  const [otp, setOtp] = useState('')
  const [loading, setLoading] = useState(false)
  const [resendLoading, setResendLoading] = useState(false)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const [cooldown, setCooldown] = useState(0)

  useEffect(() => {
    if (!email) {
      toast.error('Email not found. Please register again.')
      navigate('/', { replace: true })
    }
  }, [email, navigate, toast])

  useEffect(() => {
    if (cooldown <= 0) return

    const timer = setTimeout(() => {
      setCooldown((current) => Math.max(0, current - 1))
    }, 1000)

    return () => clearTimeout(timer)
  }, [cooldown])

  const handleResendOTP = async () => {
    if (!email || cooldown > 0 || resendLoading || loading) return

    try {
      setResendLoading(true)
      setError('')
      setMessage('')

      const { response, data } = await resendOTP({
        email,
        purpose
      })

      if (!response.ok) {
        const errorMessage = data?.message || 'Resend OTP failed'
        setError(errorMessage)
        toast.error(errorMessage)
        return
      }

      const successMessage = data?.message || 'OTP resent successfully'

      setMessage(successMessage)
      toast.success(successMessage)
      setCooldown(30)
      setOtp('')

    } catch (err) {
      console.error('Resend OTP Error:', err)
      setError('Backend connection failed')
      toast.error('Backend connection failed')
    } finally {
      setResendLoading(false)
    }
  }

  const handleVerifyOTP = async (e) => {
    e.preventDefault()

    if (!email) {
      setError('Email not found. Please register again.')
      return
    }

    if (!/^\d{6}$/.test(otp)) {
      setError('Please enter a valid 6-digit OTP')
      return
    }

    try {
      setLoading(true)
      setError('')
      setMessage('')

      const { response, data } = await verifyOTP({
        email,
        otp,
        purpose
      })

      if (!response.ok) {
        const errorMessage = data?.message || 'OTP verification failed'
        setError(errorMessage)
        toast.error(errorMessage)
        return
      }

      const successMessage = data?.message || 'OTP verified successfully'

      setMessage(successMessage)
      toast.success(successMessage)

      // Password reset flow: backend returns a single-use reset token
      if (purpose === 'password-reset') {
        const resetToken = data?.resetToken

        if (!resetToken) {
          setError('Reset token not received from server')
          toast.error('Reset token not received from server')
          return
        }

        navigate('/reset-password', {
          replace: true,
          state: { email, resetToken }
        })

        return
      }

      // OTP login flow: backend returns an access token on successful verification
      if (data?.accessToken) {
        setAccessToken(data.accessToken)

        toast.success('Login successful!')
        navigate('/dashboard', { replace: true })
        return
      }

      // Default flow: email verification (registration) → set password
      navigate('/set-password', {
        replace: true,
        state: { email, purpose }
      })

    } catch (err) {
      console.error('OTP Verification Error:', err)
      setError('Backend connection failed')
      toast.error('Backend connection failed')
    } finally {
      setLoading(false)
    }
  }

  const inputClasses =
    'input-field w-full rounded-xl border border-secondary bg-surface-soft py-4 text-center text-2xl font-bold tracking-[10px] text-text placeholder:text-text-muted shadow-sm outline-none transition-all duration-200 focus:border-primary focus:bg-surface focus:ring-4 focus:ring-primary/10 disabled:cursor-not-allowed disabled:opacity-60'

  const errorClasses = 'error-text'

  const successClasses = 'success-text'

  return (
    <AuthLayout>
      <button
        type="button"
        onClick={() => navigate('/')}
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
          Verify OTP
        </h1>

        <p className="mt-2 text-sm text-text-secondary sm:text-base">
          Enter the 6-digit verification code sent to your email
        </p>
      </div>

      {email && (
        <div className="mt-6 flex items-center justify-center gap-2 rounded-xl border border-secondary bg-surface-soft px-4 py-3">
          <Mail size={17} className="shrink-0 text-primary" />
          <p className="text-sm break-all text-text-secondary">{email}</p>
        </div>
      )}

      <form onSubmit={handleVerifyOTP} className="mt-6">
        <input
          type="text"
          inputMode="numeric"
          autoComplete="one-time-code"
          maxLength={6}
          value={otp}
          onChange={(e) => {
            setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))
            setError('')
            setMessage('')
          }}
          placeholder="Enter 6-digit OTP"
          disabled={loading}
          className={inputClasses}
        />

        {error && <p className={errorClasses}>{error}</p>}

        {message && <p className={successClasses}>{message}</p>}

        <button
          type="submit"
          disabled={loading || otp.length !== 6}
          className="btn-primary-lg mt-6"
        >
          {loading ? 'Verifying...' : 'Verify OTP'}
        </button>
      </form>

      <div className="mt-6 text-center">
        <p className="mb-3 text-sm text-text-secondary">
          Didn't receive the OTP?
        </p>

        <button
          type="button"
          onClick={handleResendOTP}
          disabled={loading || resendLoading || cooldown > 0}
          className="font-semibold text-primary transition-colors hover:text-primary-hover disabled:cursor-not-allowed disabled:text-text-muted"
        >
          {resendLoading
            ? 'Sending OTP...'
            : cooldown > 0
              ? `Resend OTP in ${cooldown}s`
              : 'Resend OTP'}
        </button>
      </div>

      <p className="mt-8 text-center text-xs text-text-muted">
        Please don't share your OTP with anyone.
      </p>
    </AuthLayout>
  )
}

export default VerifyOTP
