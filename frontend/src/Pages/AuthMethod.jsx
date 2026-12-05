
import { useNavigate } from 'react-router-dom'
import { Mail, Phone, ArrowLeft, ShieldCheck } from 'lucide-react'

import { AuthLayout } from '../Components/AuthLayout'

const AuthMethod = () => {
  const navigate = useNavigate()

  return (
    <AuthLayout>
      <div className="text-center">
        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-linear-to-br from-primary to-primary-deep text-white shadow-lg shadow-primary/30">
          <ShieldCheck size={32} />
        </div>

        <h1 className="font-display text-3xl font-bold tracking-tight text-text">
          Welcome Back!
        </h1>

        <p className="mt-2 text-sm text-text-secondary sm:text-base">
          Choose your preferred login method
        </p>
      </div>

      <div className="mt-8 space-y-4">
        {/* Email Login */}
        <button
          onClick={() => navigate('/email-password')}
          className="group w-full flex items-center gap-4 rounded-2xl bg-linear-to-r from-primary to-primary-deep p-4 text-left text-white shadow-lg shadow-primary/30 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-primary/40 active:scale-[0.98]"
        >
          <span className="rounded-xl bg-white/20 p-3 transition-transform duration-300 group-hover:rotate-12">
            <Mail size={24} />
          </span>

          <span className="flex-1">
            <span className="block font-semibold text-base sm:text-lg">
              Login with Email
            </span>
            <span className="mt-0.5 block text-xs text-white/80 sm:text-sm">
              Continue using email and password
            </span>
          </span>

          <span className="text-xl text-white/80 transition-transform duration-300 group-hover:translate-x-1">
            →
          </span>
        </button>

        {/* Phone Login */}
        <button
          onClick={() => navigate('/phone-login')}
          className="group w-full flex items-center gap-4 rounded-2xl bg-linear-to-r from-primary-deep via-primary to-primary-hover p-4 text-left text-white shadow-lg shadow-primary/30 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-primary/40 active:scale-[0.98]"
        >
          <span className="rounded-xl bg-white/20 p-3 transition-transform duration-300 group-hover:rotate-12">
            <Phone size={24} />
          </span>

          <span className="flex-1">
            <span className="block font-semibold text-base sm:text-lg">
              Login with Number
            </span>
            <span className="mt-0.5 block text-xs text-white/80 sm:text-sm">
              Continue using your mobile number
            </span>
          </span>

          <span className="text-xl text-white/80 transition-transform duration-300 group-hover:translate-x-1">
            →
          </span>
        </button>
      </div>

      {/* Back Button */}
      <button
        onClick={() => navigate('/')}
        className="mx-auto mt-7 flex items-center justify-center gap-2 rounded-xl px-4 py-2 font-medium text-text-secondary transition-all duration-300 hover:-translate-x-1 hover:text-primary"
      >
        <ArrowLeft size={18} />
        Back to Home
      </button>

      {/* Footer */}
      <p className="mt-8 text-center text-xs text-text-muted">
        Secure &amp; Easy Login Experience
      </p>
    </AuthLayout>
  )
}

export default AuthMethod
