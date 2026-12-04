
import { useNavigate, useLocation } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { verifyOTP, resendOTP } from '../services/authService'
import { useToast } from '../context/useToast'
import { ShieldCheck, ArrowLeft, Mail } from 'lucide-react'

const ResetOTP = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const toast = useToast()

  const email = location.state?.email || ''
  const purpose = location.state?.purpose || 'password-reset'

  const [otp, setOtp] = useState('')
  const [cooldown, setCooldown] = useState(0)
  const [loading, setLoading] = useState(false)
  const [resending, setResending] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!email) {
      toast.error('Email not found. Please try again.')
      navigate('/forgot-password', { replace: true })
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
    if (!email || resending || loading || cooldown > 0) return

    try {
      setResending(true)
      setError('')

      const { response, data } = await resendOTP({
        email,
        purpose
      })

      if (!response.ok) {
        const message = data?.message || 'Resend OTP failed'
        setError(message)
        toast.error(message)
        return
      }

      setOtp('')
      setCooldown(30)

      toast.success(data?.message || 'OTP resent successfully')

    } catch (err) {
      console.error('Resend OTP Error:', err)
      setError('Backend connection failed')
      toast.error('Backend connection failed')
    } finally {
      setResending(false)
    }
  }

  const handleVerify = async (e) => {
    e.preventDefault()

    if (!email) {
      navigate('/forgot-password', { replace: true })
      return
    }

    if (!/^\d{6}$/.test(otp)) {
      setError('Please enter a valid 6-digit OTP')
      return
    }

    try {
      setLoading(true)
      setError('')

      const { response, data } = await verifyOTP({
        email,
        otp,
        purpose
      })

      if (!response.ok) {
        const message = data?.message || 'OTP verification failed'
        setError(message)
        toast.error(message)
        return
      }

      const resetToken = data?.resetToken

      if (!resetToken) {
        console.error('Reset token missing:', data)
        setError('Reset token not received from server')
        toast.error('Reset token not received from server')
        return
      }

      toast.success('OTP verified successfully')

      navigate('/reset-password', {
        replace: true,
        state: {
          email,
          resetToken
        }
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
          onClick={() => navigate('/forgot-password')}
          className="flex items-center gap-2 text-gray-500 hover:text-blue-600 mb-7 transition"
          disabled={loading || resending}
        >
          <ArrowLeft size={18} />
          Back
        </button>

        <div className="text-center mb-8">

          <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-blue-100 text-blue-600 flex items-center justify-center">
            <ShieldCheck size={32} />
          </div>

          <h1 className="text-3xl font-bold text-gray-800">
            Verify Reset OTP
          </h1>

          <p className="text-gray-500 mt-2">
            Enter the 6-digit OTP sent to your registered email.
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

        <form onSubmit={handleVerify}>

          <input
            type="text"
            inputMode="numeric"
            autoComplete="one-time-code"
            maxLength={6}
            value={otp}
            onChange={(e) => {
              setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))
              setError('')
            }}
            placeholder="Enter 6-digit OTP"
            disabled={loading || resending}
            className="w-full border border-gray-200 p-4 rounded-xl mb-4 text-center text-2xl tracking-[12px] font-semibold outline-none focus:ring-2 focus:ring-blue-500 transition"
          />

          {error && (
            <p className="text-red-500 text-sm text-center mb-4">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading || resending || otp.length !== 6}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold p-3.5 rounded-xl shadow-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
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
            disabled={loading || resending || cooldown > 0}
            className="text-blue-600 font-semibold hover:text-blue-800 disabled:text-gray-400 disabled:cursor-not-allowed transition"
          >
            {resending
              ? 'Sending OTP...'
              : cooldown > 0
                ? `Resend OTP in ${cooldown}s`
                : 'Resend OTP'}
          </button>

        </div>

        <p className="text-center text-gray-400 text-xs mt-8">
          Never share your OTP with anyone.
        </p>

      </div>
    </div>
  )
}

export default ResetOTP
