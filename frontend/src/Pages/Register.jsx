
  import { useNavigate } from 'react-router-dom'
  import { useState } from 'react'

  import { registerUser } from '../services/authService'
  import { useToast } from '../context/useToast'
  import { AuthLayout } from '../Components/AuthLayout'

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

    const inputClasses = 'input-field-icon'

    const iconClasses =
      'pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-text-muted transition-colors focus-within:text-primary'

    return (
      <AuthLayout>
        <div className="text-center">
          <div
            className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl
            bg-linear-to-br from-primary to-primary-deep
            text-white shadow-lg shadow-primary/30"
          >
            <UserPlus size={30} />
          </div>

          <h1 className="font-display text-3xl font-bold tracking-tight text-text">
            Create Account
          </h1>

          <p className="mt-2 text-sm text-text-secondary sm:text-base">
            Register your details to get started
          </p>
        </div>

        <div className="mt-8 space-y-5">
          {/* Full Name */}
          <div>
            <label htmlFor="name" className="label">
              Full Name
            </label>

            <div className="relative group">
              <User size={19} className={iconClasses} />

              <input
                id="name"
                name="name"
                type="text"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your full name"
                autoComplete="name"
                disabled={loading}
                className={inputClasses}
              />
            </div>
          </div>

          {/* Email */}
          <div>
            <label htmlFor="email" className="label">
              Email Address
            </label>

            <div className="relative group">
              <Mail size={19} className={iconClasses} />

              <input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email address"
                autoComplete="email"
                disabled={loading}
                className={inputClasses}
              />
            </div>
          </div>

          {/* Phone */}
          <div>
            <label htmlFor="phone" className="label">
              Mobile Number
            </label>

            <div className="relative group">
              <Phone size={19} className={iconClasses} />

              <input
                id="phone"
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
                className={inputClasses}
              />
            </div>
          </div>

          {/* Register Button */}
          <button
            onClick={handleRegister}
            disabled={loading}
            className="btn-primary-lg mt-5"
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
        <p className="mt-7 text-center text-sm text-text-secondary">
          Already have an account?{' '}
          <button
            onClick={() => navigate('/login')}
            disabled={loading}
            className="font-bold text-primary transition-all hover:text-primary-hover hover:underline"
          >
            Login
          </button>
        </p>

        {/* Footer */}
        <div className="mt-7 flex items-center justify-center gap-2 border-t border-secondary pt-5">
          <ShieldCheck size={16} className="text-success" />

          <p className="text-xs text-text-muted">
            Secure Authentication System
          </p>
        </div>
      </AuthLayout>
    )
  }

  export default Register
