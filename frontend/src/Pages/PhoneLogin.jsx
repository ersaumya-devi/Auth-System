
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useToast } from '../context/useToast'
import { sendPhoneOTP } from '../services/authService'
import { Phone, ArrowLeft, ShieldCheck } from 'lucide-react'

const PhoneLogin = () => {
  const navigate = useNavigate()
  const toast = useToast()

  const [phone, setPhone] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSendOTP = async (e) => {
    e.preventDefault()

    const cleanedPhone = phone.replace(/\D/g, '')

    if (cleanedPhone.length !== 10) {
      setError('Please enter a valid 10-digit mobile number')
      return
    }

    try {
      setLoading(true)
      setError('')

      const { response, data } = await sendPhoneOTP({
        phone: cleanedPhone,
        purpose: 'phone-login'
      })

      if (!response.ok) {
        const errorMessage = data?.message || 'Unable to send OTP'
        setError(errorMessage)
        toast.error(errorMessage)
        return
      }

      toast.success(data?.message || 'OTP sent successfully')

      navigate('/verify-phone-otp', {
        state: {
          phone: cleanedPhone,
          purpose: 'phone-login'
        }
      })

    } catch (err) {
      console.error('Phone Login Error:', err)
      setError('Something went wrong. Please try again.')
      toast.error('Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-100 px-4 py-8">

      <div className="w-full max-w-md bg-white/90 backdrop-blur-xl p-8 sm:p-10 rounded-3xl shadow-2xl border border-white">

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
            Phone Login
          </h1>

          <p className="text-gray-500 mt-2">
            Enter your mobile number to receive a verification OTP
          </p>

        </div>

        <form onSubmit={handleSendOTP}>

          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Mobile Number
          </label>

          <div className="relative mb-4">

            <Phone
              size={19}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <span className="absolute left-11 top-1/2 -translate-y-1/2 text-gray-500 text-sm">
              +91
            </span>

            <input
              type="tel"
              inputMode="numeric"
              autoComplete="tel-national"
              value={phone}
              onChange={(e) => {
                setPhone(
                  e.target.value.replace(/\D/g, '').slice(0, 10)
                )
                setError('')
              }}
              placeholder="Enter 10-digit number"
              maxLength={10}
              className="w-full border border-gray-200 pl-20 pr-4 py-3.5 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
            />

          </div>

          {error && (
            <p className="text-red-500 text-sm text-center mb-4">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading || phone.length !== 10}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3.5 rounded-xl shadow-lg shadow-blue-200 transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Please wait...' : 'Send OTP'}
          </button>

        </form>

        <p className="text-center text-gray-400 text-xs mt-7">
          We will send an OTP to your registered mobile number.
        </p>

      </div>
    </div>
  )
}

export default PhoneLogin
