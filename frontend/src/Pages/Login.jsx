
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { loginWithPassword, setAccessToken } from '../services/authService'
import { useToast } from '../context/useToast'
import { AuthLayout } from '../Components/AuthLayout'
import { Mail, Lock, ArrowLeft, LogIn } from 'lucide-react'

const Login = () => {
  const navigate = useNavigate()
  const toast = useToast()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleLogin = async () => {
    if (!email || !password) {
      setError('Please enter email and password')
      return
    }

    try {
      setLoading(true)
      setError('')

      const { response, data } = await loginWithPassword({
        email: email.trim().toLowerCase(),
        password
      })

      if (!response.ok) {
        setError(data?.message || 'Login failed')
        toast.error(data?.message || 'Login failed')
        return
      }

      // Store access token
      setAccessToken(data.accessToken)

      toast.success('Login successful!')

      navigate('/dashboard')

    } catch (error) {
      console.error('Login Error:', error)
      setError('Backend connection failed')
    } finally {
      setLoading(false)
    }
  }

  const inputClasses = 'input-field-icon'

  const labelClasses = 'label'

  const errorClasses = 'error-text'

  return (
    <AuthLayout>
      <button
        type="button"
        onClick={() => navigate('/')}
        className="mb-7 flex items-center gap-2 text-text-secondary transition-all duration-200 hover:-translate-x-0.5 hover:text-primary"
      >
        <ArrowLeft size={18} />
        Back to Login
      </button>

      <div className="text-center">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary shadow-inner">
          <LogIn size={30} />
        </div>

        <h1 className="font-display text-3xl font-bold tracking-tight text-text">
          Welcome Back
        </h1>

        <p className="mt-2 text-sm text-text-secondary sm:text-base">
          Login with your email and password
        </p>
      </div>

      <div className="mt-8 space-y-5">
        <div>
          <label htmlFor="email" className={labelClasses}>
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
              onChange={(e) => setEmail(e.target.value)}
              className={inputClasses}
              autoComplete="email"
            />
          </div>
        </div>

        <div>
          <label htmlFor="password" className={`${labelClasses} mt-1`}>
            Password
          </label>

          <div className="relative">
            <Lock
              size={19}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted"
            />

            <input
              id="password"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={inputClasses}
              autoComplete="current-password"
            />
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="button"
            onClick={() => navigate('/forgot-password')}
            className="text-sm font-medium text-primary transition-colors hover:text-primary-hover hover:underline"
          >
            Forgot Password?
          </button>
        </div>

        {error && <p className={errorClasses}>{error}</p>}

        <button
          onClick={handleLogin}
          disabled={loading}
          className="btn-primary-lg mt-2"
        >
          {loading ? 'Logging in...' : 'Login'}
        </button>
      </div>

      <p className="mt-7 text-center text-sm text-text-secondary">
        Don't have an account?{' '}
        <button
          onClick={() => navigate('/')}
          className="font-bold text-primary transition-colors hover:text-primary-hover hover:underline"
        >
          Sign Up
        </button>
      </p>
    </AuthLayout>
  )
}

export default Login
