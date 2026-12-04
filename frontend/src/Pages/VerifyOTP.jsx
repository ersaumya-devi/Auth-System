
import { useState, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { verifyOTP, resendOTP, setAccessToken } from '../services/authService'
import { useToast } from '../context/useToast'
import { ShieldCheck, ArrowLeft, Mail } from 'lucide-react'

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

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-100 px-4 py-8">

      <div className="w-full max-w-md bg-white/90 backdrop-blur-xl p-8 sm:p-10 rounded-3xl shadow-2xl border border-white">

        <button
          type="button"
          onClick={() => navigate('/')}
          className="flex items-center gap-2 text-gray-500 hover:text-blue-600 mb-7 transition"
        >
          <ArrowLeft size={18} />
          Back
        </button>

        <div className="text-center mb-8">

          <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-blue-100 text-blue-600 flex items-center justify-center">
            <ShieldCheck size={32} />
          </div>

          <h1 className="text-3xl font-bold text-gray-800">
            Verify OTP
          </h1>

          <p className="text-gray-500 mt-2">
            Enter the 6-digit verification code sent to your email
          </p>

        </div>

        {email && (
          <div className="flex items-center justify-center gap-2 bg-blue-50 rounded-xl p-3 mb-6">
            <Mail size={17} className="text-blue-600" />
            <p className="text-sm text-blue-700 break-all">
              {email}
            </p>
          </div>
        )}

        <form onSubmit={handleVerifyOTP}>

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
            className="w-full border border-gray-200 p-4 rounded-xl mb-4 text-center text-md tracking-[12px] font-semibold outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
          />

          {error && (
            <p className="text-red-500 text-sm text-center mb-4">
              {error}
            </p>
          )}

          {message && (
            <p className="text-green-600 text-sm text-center mb-4">
              {message}
            </p>
          )}

          <button
            type="submit"
            disabled={loading || otp.length !== 6}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold p-3.5 rounded-xl shadow-lg shadow-blue-200 transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Verifying...' : 'Verify OTP'}
          </button>

        </form>

        <div className="text-center mt-6">

          <p className="text-gray-500 text-sm mb-3">
            Didn't receive the OTP?
          </p>

          <button
            type="button"
            onClick={handleResendOTP}
            disabled={loading || resendLoading || cooldown > 0}
            className="text-blue-600 font-semibold hover:text-blue-800 disabled:text-gray-400 disabled:cursor-not-allowed transition"
          >
            {resendLoading
              ? 'Sending OTP...'
              : cooldown > 0
                ? `Resend OTP in ${cooldown}s`
                : 'Resend OTP'}
          </button>

        </div>

        <p className="text-center text-gray-400 text-xs mt-8">
          Please don't share your OTP with anyone.
        </p>

      </div>
    </div>
  )
}

export default VerifyOTP
