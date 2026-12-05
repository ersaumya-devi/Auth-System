
import { useState, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import {
  setPassword as apiSetPassword,
  loginWithPassword,
  setAccessToken
} from '../services/authService'
import { useToast } from '../context/useToast'
import { AuthLayout } from '../Components/AuthLayout'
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
          accessToken = loginResponse.data?.accessToken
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
        className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted"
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
        className="w-full rounded-xl border border-secondary bg-surface-soft py-3.5 pl-12 pr-12 text-text placeholder:text-text-muted shadow-sm outline-none transition-all duration-200 focus:border-primary focus:bg-surface focus:ring-4 focus:ring-primary/10 disabled:cursor-not-allowed disabled:opacity-60"
      />

      <button
        type="button"
        onClick={onToggle}
        disabled={loading}
        aria-label={show ? 'Hide password' : 'Show password'}
        className="absolute right-4 top-1/2 -translate-y-1/2 text-text-muted transition-colors hover:text-primary disabled:cursor-not-allowed disabled:opacity-60"
      >
        {show ? <EyeOff size={19} /> : <Eye size={19} />}
      </button>
    </div>
  )

  const errorClasses = 'error-text'

  return (
    <AuthLayout>
      <div className="text-center">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary shadow-inner">
          <ShieldCheck size={32} />
        </div>

        <h1 className="font-display text-3xl font-bold tracking-tight text-text">
          Set Your Password
        </h1>

        <p className="mt-2 text-sm text-text-secondary sm:text-base">
          Create a strong password for your account
        </p>
      </div>

      <form onSubmit={handleSubmit} className="mt-8">
        <label className="label">
          New Password
        </label>

        {passwordField(
          password,
          setPassword,
          'Enter new password',
          showPassword,
          () => setShowPassword((current) => !current)
        )}

        <div className="mt-5 mb-6">
          <p className="mb-3 text-sm font-semibold text-text">
            Password requirements
          </p>

          <div className="space-y-2">
            {passwordRules.map((rule) => (
              <div
                key={rule.label}
                className={`flex items-center gap-2 text-sm ${
                  rule.valid ? 'text-success' : 'text-text-muted'
                }`}
              >
                <CheckCircle2 size={16} />
                {rule.label}
              </div>
            ))}
          </div>
        </div>

        <label className="label">
          Confirm Password
        </label>

        {passwordField(
          confirmPassword,
          setConfirmPassword,
          'Confirm your password',
          showConfirmPassword,
          () => setShowConfirmPassword((current) => !current)
        )}

        {error && <p className={errorClasses}>{error}</p>}

        {confirmPassword && (
          <p
            className={`mt-3 text-sm ${
              password === confirmPassword
                ? 'text-success'
                : 'text-error'
            }`}
          >
            {password === confirmPassword
              ? 'Passwords match'
              : 'Passwords do not match'}
          </p>
        )}

        <button
          type="submit"
          disabled={loading || !password || !confirmPassword}
          className="btn-primary-lg mt-7"
        >
          {loading ? 'Creating Password...' : 'Create Password'}
        </button>
      </form>

      <p className="mt-8 text-center text-xs text-text-muted">
        Your password should be strong and unique.
      </p>
    </AuthLayout>
  )
}

export default SetPassword
