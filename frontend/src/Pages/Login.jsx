
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { loginWithPassword, setAccessToken } from '../services/authService'
import { useToast } from '../context/useToast'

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

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100">
      <div className="bg-white p-10 rounded-2xl shadow-xl w-full max-w-md">

        <h1 className="text-3xl font-bold text-center mb-2">
          Welcome Back
        </h1>

        <p className="text-gray-500 text-center mb-8">
          Login with your email and password
        </p>

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full border p-3 rounded-lg mb-4"
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full border p-3 rounded-lg mb-4"
        />

        <div className="flex justify-end mb-4">
          <button
            onClick={() => navigate('/forgot-password')}
            className="text-blue-600 text-sm font-medium hover:underline"
          >
            Forgot Password?
          </button>
        </div>

        {error && (
          <p className="text-red-500 text-sm text-center mb-4">
            {error}
          </p>
        )}

        <button
          onClick={handleLogin}
          disabled={loading}
          className="w-full bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700 disabled:opacity-50"
        >
          {loading ? 'Logging in...' : 'Login'}
        </button>

        <button
          onClick={() => navigate('/')}
          className="w-full text-gray-500 mt-4"
        >
          Create New Account
        </button>

      </div>
    </div>
  )
}

export default Login
