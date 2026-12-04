
import { useNavigate, useLocation } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { useToast } from '../context/useToast'
import { verifyPhoneOTP, sendPhoneOTP, setAccessToken } from '../services/authService'
import { Phone, ArrowLeft, ShieldCheck } from 'lucide-react'

const VerifyPhoneOTP = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const toast = useToast()

  const phone = location.state?.phone || ''
  const purpose = location.state?.purpose || 'phone-login'

  const [otp, setOtp] = useState('')
  const [loading, setLoading] = useState(false)
  const [resendLoading, setResendLoading] = useState(false)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const [cooldown, setCooldown] = useState(0)

  useEffect(() => {
    if (cooldown <= 0) return

    const timer = setTimeout(() => {
      setCooldown((current) => Math.max(0, current - 1))
    }, 1000)

    return () => clearTimeout(timer)
  }, [cooldown])

  const handleResendOTP = async () => {
    if (!phone || cooldown > 0 || resendLoading || loading) return

    try {
      setResendLoading(true)
      setError('')
      setMessage('')

      const { response, data } = await sendPhoneOTP({
        phone,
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

  const handleVerify = async (e) => {
    e.preventDefault()

    if (!phone) {
      toast.error('Please go back and enter your mobile number')
      navigate('/phone-login')
      return
    }

    if (!/^\d{6}$/.test(otp)) {
      toast.error('Please enter a valid 6-digit OTP')
      return
    }

    try {
      setLoading(true)
      setError('')
      setMessage('')

      const { response, data } = await verifyPhoneOTP({
        phone,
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

      if (data?.accessToken) {
        setAccessToken(data.accessToken)
        navigate('/dashboard', { replace: true })
        return
      }

      toast.error('Login failed. Please try again.')

    } catch (err) {
      console.error('Verify OTP Error:', err)
      setError('Backend connection failed')
      toast.error('Backend connection failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="bg-white p-8 sm:p-10 rounded-2xl shadow-xl w-full max-w-md">
        <button
          type="button"
          onClick={() => navigate('/phone-login')}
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
            Verify Phone OTP
          </h1>

          <p className="text-gray-500 mt-2">
            Enter the 6-digit OTP sent to your phone
          </p>

        </div>

        {phone && (
          <div className="flex items-center justify-center gap-2 bg-blue-50 rounded-xl p-3 mb-6">
            <Phone size={17} className="text-blue-600" />
            <p className="text-sm text-blue-700 break-all">
              {phone}
            </p>
          </div>
        )}

        <form onSubmit={handleVerify}>

          <input
            type="text"
            value={otp}
            onChange={(e) => {
              setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))
              setError('')
              setMessage('')
            }}
            maxLength="6"
            placeholder="Enter 6-digit OTP"
            disabled={loading}
            className="w-full border border-gray-200 p-3 rounded-lg mb-4 text-center tracking-widest disabled:opacity-60"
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
            className="w-full bg-blue-600 text-white p-3 rounded-lg disabled:opacity-50"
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

        <button
          type="button"
          onClick={() => navigate('/phone-login')}
          className="w-full text-gray-500 mt-4"
        >
          Back to Phone Login
        </button>

      </div>
    </div>
  )
}

export default VerifyPhoneOTP
