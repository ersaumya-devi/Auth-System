
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Eye, EyeOff, Mail, Lock, ArrowLeft } from 'lucide-react'
import { loginWithPassword, setAccessToken } from '../services/authService'
import { useToast } from '../context/useToast'

import { AuthLayout } from '../Components/AuthLayout'

const EmailPassword = () => {
  const navigate = useNavigate()
  const toast = useToast()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleLogin = async (e) => {
    e.preventDefault()

    const normalizedEmail = email.trim().toLowerCase()

    if (!normalizedEmail || !password) {
      setError('Please enter email and password')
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

      const { response, data } = await loginWithPassword({
        email: normalizedEmail,
        password
      })

      if (!response.ok) {
        const message = data?.message || 'Login failed'
        setError(message)
        toast.error(message)
        return
      }

      if (!data?.accessToken) {
        throw new Error('Access token missing from server response')
      }

      setAccessToken(data.accessToken)

      toast.success('Login successful!')
      navigate('/dashboard', { replace: true })

    } catch (err) {
      console.error('Login Error:', err)
      setError('Unable to connect to server. Please try again.')
      toast.error('Backend connection failed')
    } finally {
      setLoading(false)
    }
  }

  const inputClasses = 'input-field-icon'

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
          <Lock size={30} />
        </div>

        <h1 className="font-display text-3xl font-bold tracking-tight text-text">
          Welcome Back
        </h1>

        <p className="mt-2 text-sm text-text-secondary sm:text-base">
          Login with your email and password
        </p>
      </div>

      <form onSubmit={handleLogin} className="mt-8">
        <label htmlFor="email" className="label">
          Email Address
        </label>

        <div className="relative">
          <Mail
            size={19}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted"
          />

          <input
            id="email"
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value)
              setError('')
            }}
            className={inputClasses}
            autoComplete="email"
          />
        </div>

        <label htmlFor="password" className={`label mt-5`}>
          Password
        </label>

        <div className="relative">
          <Lock
            size={19}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted"
          />

          <input
            id="password"
            type={showPassword ? 'text' : 'password'}
            placeholder="Enter your password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value)
              setError('')
            }}
            className={inputClasses}
            autoComplete="current-password"
          />

          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-text-muted transition-colors hover:text-primary"
            aria-label={showPassword ? 'Hide password' : 'Show password'}
          >
            {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
          </button>
        </div>

        {error && <p className={errorClasses}>{error}</p>}

        <div className="mt-5 flex justify-end">
          <button
            type="button"
            onClick={() => navigate('/forgot-password')}
            className="text-sm font-medium text-primary transition-colors hover:text-primary-hover hover:underline"
          >
            Forgot Password?
          </button>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="btn-primary-lg mt-6"
        >
          {loading ? 'Logging in...' : 'Login'}
        </button>
      </form>

      <p className="mt-7 text-center text-sm text-text-secondary">
        Don't have an account?{' '}
        <button
          onClick={() => navigate('/')}
          className="font-semibold text-primary transition-colors hover:underline"
        >
          Sign Up
        </button>
      </p>

      <p className="mt-4 text-center text-xs text-text-muted">
        Prefer not to use a password?{' '}
        <button
          type="button"
          onClick={() => navigate('/email-otp')}
          className="font-semibold text-primary transition-colors hover:underline"
        >
          Login with verification code
        </button>
      </p>
    </AuthLayout>
  )
}

export default EmailPassword
