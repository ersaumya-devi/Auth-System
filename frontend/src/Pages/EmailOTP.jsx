
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { resendOTP } from '../services/authService'
import { useToast } from '../context/useToast'
import { Mail, ArrowLeft, ShieldCheck } from 'lucide-react'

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

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-100 px-4 py-8">

      <div className="bg-white/90 backdrop-blur-xl p-8 sm:p-10 rounded-3xl shadow-2xl border border-white w-full max-w-md">

        <button
          type="button"
          onClick={() => navigate('/login')}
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
            Login with Email OTP
          </h1>

          <p className="text-gray-500 mt-2">
            Enter your email to receive a verification code
          </p>

        </div>

        <form onSubmit={handleSendOTP}>

          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Email Address
          </label>

          <div className="relative mb-4">
            <Mail
              size={19}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value)
                setError('')
              }}
              className="w-full border border-gray-200 pl-12 pr-4 py-3.5 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 transition"
            />
          </div>

          {error && (
            <p className="text-red-500 text-sm text-center mb-4">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold p-3.5 rounded-xl shadow-lg shadow-blue-200 transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Sending OTP...' : 'Send OTP'}
          </button>

        </form>

      </div>
    </div>
  )
}

export default EmailOTP
