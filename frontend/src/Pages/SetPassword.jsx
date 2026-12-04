
import { useState, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import {
  setPassword as apiSetPassword,
  loginWithPassword,
  setAccessToken
} from '../services/authService'
import { useToast } from '../context/useToast'
import {
  Lock,
  Eye,
  EyeOff,
  ShieldCheck,
  CheckCircle2
} from 'lucide-react'

const SetPassword = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const toast = useToast()

  const email = location.state?.email

  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!email) {
      toast.error('Email not found. Please register again.')
      navigate('/', { replace: true })
    }
  }, [email, navigate, toast])

  const passwordRules = [
    {
      label: 'At least 8 characters',
      valid: password.length >= 8
    },
    {
      label: 'One uppercase letter',
      valid: /[A-Z]/.test(password)
    },
    {
      label: 'One lowercase letter',
      valid: /[a-z]/.test(password)
    },
    {
      label: 'One number',
      valid: /[0-9]/.test(password)
    },
    {
      label: 'One special character',
      valid: /[^A-Za-z0-9]/.test(password)
    }
  ]

  const validatePasswordStrength = (pwd) => {
    if (pwd.length < 8) {
      return 'Password must be at least 8 characters'
    }

    if (!/[A-Z]/.test(pwd)) {
      return 'Password must contain an uppercase letter'
    }

    if (!/[a-z]/.test(pwd)) {
      return 'Password must contain a lowercase letter'
    }

    if (!/[0-9]/.test(pwd)) {
      return 'Password must contain a number'
    }

    if (!/[^A-Za-z0-9]/.test(pwd)) {
      return 'Password must contain a special character'
    }

    return ''
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!email) {
      toast.error('Email not found. Please register again.')
      navigate('/', { replace: true })
      return
    }

    const strengthError = validatePasswordStrength(password)

    if (strengthError) {
      setError(strengthError)
      return
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match')
      return
    }

    try {
      setLoading(true)
      setError('')

      const { response, data } = await apiSetPassword({
        email,
        password,
        confirmPassword
      })

      if (!response.ok) {
        const message = data?.message || 'Password creation failed'
        setError(message)
        toast.error(message)
        return
      }

      // If backend returns an access token, use it directly.
      // Otherwise, login with the newly created password.
      let accessToken = data?.accessToken

      if (!accessToken) {
        const loginResponse = await loginWithPassword({
          email,
          password
        })

        if (loginResponse.response.ok && loginResponse.data?.accessToken) {
          accessToken = loginResponse.data.accessToken
        } else {
          toast.success('Password created successfully!')
          toast.error(
            loginResponse.data?.message || 'Please login manually.'
          )
          navigate('/email-password', { replace: true })
          return
        }
      }

      setAccessToken(accessToken)

      toast.success('Password created successfully!')
      navigate('/dashboard', { replace: true })

    } catch (err) {
      console.error('Set Password Error:', err)
      setError('Backend connection failed')
      toast.error('Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const passwordField = (
    value,
    onChange,
    placeholder,
    show,
    onToggle
  ) => (
    <div className="relative">
      <Lock
        size={19}
        className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
      />

      <input
        type={show ? 'text' : 'password'}
        placeholder={placeholder}
        value={value}
        onChange={(e) => {
          onChange(e.target.value)
          setError('')
        }}
        disabled={loading}
        className="w-full border border-gray-200 pl-12 pr-12 py-3.5 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 transition"
      />

      <button
        type="button"
        onClick={onToggle}
        disabled={loading}
        aria-label={show ? 'Hide password' : 'Show password'}
        className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-blue-600"
      >
        {show ? <EyeOff size={19} /> : <Eye size={19} />}
      </button>
    </div>
  )

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-100 px-4 py-8">

      <div className="w-full max-w-md bg-white/90 backdrop-blur-xl p-8 sm:p-10 rounded-3xl shadow-2xl border border-white">

        <div className="text-center mb-8">

          <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-blue-100 text-blue-600 flex items-center justify-center">
            <ShieldCheck size={32} />
          </div>

          <h1 className="text-3xl font-bold text-gray-800">
            Set Your Password
          </h1>

          <p className="text-gray-500 mt-2">
            Create a strong password for your account
          </p>

        </div>

        <form onSubmit={handleSubmit}>

          <label className="block text-sm font-semibold text-gray-700 mb-2">
            New Password
          </label>

          {passwordField(
            password,
            setPassword,
            'Enter new password',
            showPassword,
            () => setShowPassword((current) => !current)
          )}

          <div className="mt-4 mb-6">
            <p className="text-sm font-semibold text-gray-700 mb-3">
              Password requirements
            </p>

            <div className="space-y-2">
              {passwordRules.map((rule) => (
                <div
                  key={rule.label}
                  className={`flex items-center gap-2 text-sm ${
                    rule.valid ? 'text-green-600' : 'text-gray-400'
                  }`}
                >
                  <CheckCircle2 size={16} />
                  {rule.label}
                </div>
              ))}
            </div>
          </div>

          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Confirm Password
          </label>

          {passwordField(
            confirmPassword,
            setConfirmPassword,
            'Confirm your password',
            showConfirmPassword,
            () => setShowConfirmPassword((current) => !current)
          )}

          {error && (
            <p className="text-red-500 text-sm text-center mt-4">
              {error}
            </p>
          )}

          {confirmPassword && (
            <p className={`text-sm mt-3 ${
              password === confirmPassword
                ? 'text-green-600'
                : 'text-red-500'
            }`}>
              {password === confirmPassword
                ? 'Passwords match'
                : 'Passwords do not match'}
            </p>
          )}

          <button
            type="submit"
            disabled={loading || !password || !confirmPassword}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3.5 rounded-xl shadow-lg shadow-blue-200 transition disabled:opacity-50 disabled:cursor-not-allowed mt-7"
          >
            {loading ? 'Creating Password...' : 'Create Password'}
          </button>

        </form>

        <p className="text-center text-gray-400 text-xs mt-7">
          Your password should be strong and unique.
        </p>

      </div>
    </div>
  )
}

export default SetPassword
