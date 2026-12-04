
import { useNavigate } from 'react-router-dom'
import { useState } from 'react'

import { registerUser } from '../services/authService'

import { useToast } from '../context/useToast'

import {
  User,
  Mail,
  Phone,
  UserPlus,
  ShieldCheck,
  Loader2
} from 'lucide-react'

const Register = () => {
  const navigate = useNavigate()
  const toast = useToast()

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: ''
  })

  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleRegister = async () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!formData.name.trim()) {
      toast.error('Please enter your full name')
      return
    }

    if (!emailRegex.test(formData.email.trim())) {
      toast.error('Please enter a valid email address')
      return
    }

    if (!/^\d{10}$/.test(formData.phone)) {
      toast.error('Please enter a valid 10-digit phone number')
      return
    }

    try {
      setLoading(true)

      const { response, data } = await registerUser({
        name: formData.name.trim(),
        email: formData.email.trim().toLowerCase(),
        phone: formData.phone.trim()
      })

      if (!response.ok) {
        toast.error(data?.message || 'Registration failed')
        return
      }

      toast.success('OTP sent successfully!')

      navigate('/verify-otp', {
        state: {
          email: formData.email.trim().toLowerCase()
        }
      })
    } catch (error) {
      console.error('Registration Error:', error)
      toast.error('Backend connection failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen relative overflow-hidden flex
      justify-center items-center
      bg-gradient-to-br from-indigo-100 via-blue-50 to-purple-100
      px-4 py-10">

      {/* Background Effects */}
      <div className="absolute top-10 left-10 w-64 h-64
        bg-blue-300 rounded-full blur-3xl opacity-30 animate-pulse" />

      <div className="absolute bottom-10 right-10 w-64 h-64
        bg-purple-300 rounded-full blur-3xl opacity-30 animate-pulse" />

      {/* Main Card */}
      <div className="relative bg-white/90 backdrop-blur-xl
        p-6 sm:p-10 rounded-3xl shadow-2xl
        border border-white w-full max-w-md
        animate-[fadeIn_0.7s_ease-out]">

        {/* Header */}
        <div className="text-center mb-8">

          <div className="w-16 h-16
            bg-gradient-to-br from-blue-600 to-indigo-600
            rounded-2xl flex items-center justify-center
            mx-auto mb-5 shadow-lg shadow-blue-200
            hover:rotate-6 transition-transform duration-300">

            <UserPlus size={32} className="text-white" />
          </div>

          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            Create Account
          </h1>

          <p className="text-gray-500 text-sm sm:text-base">
            Register your details to get started
          </p>

        </div>

        {/* Registration Form */}
        <div className="space-y-5">

          {/* Full Name */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Full Name
            </label>

            <div className="relative group">
              <User size={19}
                className="absolute left-4 top-1/2
                -translate-y-1/2 text-gray-400
                group-focus-within:text-blue-600 transition-colors" />

              <input
                name="name"
                type="text"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your full name"
                autoComplete="name"
                disabled={loading}
                className="w-full bg-gray-50 border border-gray-200
                  pl-12 pr-4 py-3.5 rounded-xl outline-none
                  focus:bg-white focus:border-blue-600
                  focus:ring-4 focus:ring-blue-100 transition-all
                  disabled:opacity-60"
              />
            </div>
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Email Address
            </label>

            <div className="relative group">
              <Mail size={19}
                className="absolute left-4 top-1/2
                -translate-y-1/2 text-gray-400
                group-focus-within:text-blue-600 transition-colors" />

              <input
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email address"
                autoComplete="email"
                disabled={loading}
                className="w-full bg-gray-50 border border-gray-200
                  pl-12 pr-4 py-3.5 rounded-xl outline-none
                  focus:bg-white focus:border-blue-600
                  focus:ring-4 focus:ring-blue-100 transition-all
                  disabled:opacity-60"
              />
            </div>
          </div>

          {/* Phone */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Mobile Number
            </label>

            <div className="relative group">
              <Phone size={19}
                className="absolute left-4 top-1/2
                -translate-y-1/2 text-gray-400
                group-focus-within:text-blue-600 transition-colors" />

              <input
                name="phone"
                type="tel"
                inputMode="numeric"
                value={formData.phone}
                onChange={(e) => {
                  setFormData({
                    ...formData,
                    phone: e.target.value.replace(/\D/g, '').slice(0, 10)
                  })
                }}
                placeholder="Enter 10-digit mobile number"
                autoComplete="tel-national"
                disabled={loading}
                className="w-full bg-gray-50 border border-gray-200
                  pl-12 pr-4 py-3.5 rounded-xl outline-none
                  focus:bg-white focus:border-blue-600
                  focus:ring-4 focus:ring-blue-100 transition-all
                  disabled:opacity-60"
              />
            </div>
          </div>

          {/* Register Button */}
          <button
            onClick={handleRegister}
            disabled={loading}
            className="w-full flex items-center justify-center gap-2
              bg-gradient-to-r from-blue-600 to-indigo-600
              hover:from-blue-700 hover:to-indigo-700
              text-white font-semibold p-4 rounded-xl
              shadow-lg shadow-blue-200 hover:shadow-xl
              hover:-translate-y-1 active:scale-95 transition-all
              disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {loading ? (
              <>
                <Loader2 size={20} className="animate-spin" />
                Please Wait...
              </>
            ) : (
              <>
                <UserPlus size={20} />
                Create Account
              </>
            )}
          </button>
        </div>

        {/* Login Link */}
        <p className="text-center text-gray-600 mt-7 text-sm">
          Already have an account?{' '}
          <button
            onClick={() => navigate('/login')}
            disabled={loading}
            className="text-blue-600 font-bold
              hover:text-indigo-700 hover:underline transition-all"
          >
            Login
          </button>
        </p>

        {/* Footer */}
        <div className="flex items-center justify-center gap-2
          mt-7 pt-5 border-t border-gray-100">
          <ShieldCheck size={16} className="text-green-600" />
          <p className="text-gray-400 text-xs">
            Secure Authentication System
          </p>
        </div>
      </div>

      {/* Animations */}
      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(25px) scale(0.97);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
      `}</style>
    </div>
  )
}

export default Register
