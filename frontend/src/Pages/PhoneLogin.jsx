
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useToast } from '../context/useToast'
import { sendPhoneOTP } from '../services/authService'
import { Phone, ArrowLeft, ShieldCheck } from 'lucide-react'

import { AuthLayout } from '../Components/AuthLayout'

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
          Phone Login
        </h1>

        <p className="mt-2 text-sm text-text-secondary sm:text-base">
          Enter your mobile number to receive a verification OTP
        </p>
      </div>

      <form onSubmit={handleSendOTP} className="mt-8">
        <label htmlFor="phone" className="label">
          Mobile Number
        </label>

        <div className="relative">
          <span className="absolute left-11 top-1/2 -translate-y-1/2 text-sm font-medium text-text-secondary">
            +91
          </span>

          <Phone
            size={19}
            className="absolute left-11 top-1/2 -translate-y-1/2 text-text-muted"
          />

          <input
            id="phone"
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
            className="w-full rounded-xl border border-secondary bg-surface-soft py-3.5 pl-11 pr-4 text-text placeholder:text-text-muted shadow-sm outline-none transition-all duration-200 focus:border-primary focus:bg-surface focus:ring-4 focus:ring-primary/10 disabled:cursor-not-allowed disabled:opacity-60"
          />
        </div>

        {error && <p className={errorClasses}>{error}</p>}

        <button
          type="submit"
          disabled={loading || phone.length !== 10}
          className="btn-primary-lg mt-6"
        >
          {loading ? 'Please wait...' : 'Send OTP'}
        </button>
      </form>

      <p className="mt-8 text-center text-xs text-text-muted">
        We will send an OTP to your registered mobile number.
      </p>
    </AuthLayout>
  )
}

export default PhoneLogin
