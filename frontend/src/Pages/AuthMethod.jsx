
import { useNavigate } from 'react-router-dom'
import { Mail, Phone, ArrowLeft, ShieldCheck } from 'lucide-react'

const AuthMethod = () => {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen flex items-center justify-center 
      bg-gradient-to-br from-indigo-100 via-blue-50 to-purple-100 
      px-4 py-8 overflow-hidden relative">

      {/* Background Blur Effects */}
      <div className="absolute top-10 left-10 w-64 h-64 
        bg-blue-300 rounded-full blur-3xl opacity-30 animate-pulse" />

      <div className="absolute bottom-10 right-10 w-64 h-64 
        bg-purple-300 rounded-full blur-3xl opacity-30 animate-pulse" />

      {/* Main Card */}
      <div className="relative w-full max-w-md bg-white/90 
        backdrop-blur-xl p-6 sm:p-10 rounded-3xl 
        shadow-2xl border border-white
        animate-[fadeIn_0.7s_ease-out]">

        {/* Icon */}
        <div className="flex justify-center mb-6">
          <div className="bg-gradient-to-br from-blue-600 to-indigo-600 
            p-4 rounded-2xl shadow-lg shadow-blue-200">
            <ShieldCheck size={36} className="text-white" />
          </div>
        </div>

        {/* Heading */}
        <h1 className="text-2xl sm:text-3xl font-bold 
          text-center text-gray-800 mb-2">
          Welcome Back!
        </h1>

        <p className="text-gray-500 text-center mb-8 text-sm sm:text-base">
          Choose your preferred login method
        </p>

        {/* Email Login */}
        <button
          onClick={() => navigate('/email-password')}
          className="group w-full flex items-center gap-4 
            bg-gradient-to-r from-blue-600 to-indigo-600
            text-white p-4 rounded-2xl mb-4
            shadow-lg shadow-blue-200
            hover:shadow-xl hover:shadow-blue-300
            hover:-translate-y-1 active:scale-95
            transition-all duration-300"
        >
          <div className="bg-white/20 p-3 rounded-xl 
            group-hover:rotate-12 transition-transform duration-300">
            <Mail size={24} />
          </div>

          <div className="text-left flex-1">
            <h3 className="font-semibold text-base sm:text-lg">
              Login with Email
            </h3>
            <p className="text-blue-100 text-xs sm:text-sm">
              Continue using email and password
            </p>
          </div>

          <span className="text-xl group-hover:translate-x-1 transition-transform">
            →
          </span>
        </button>

        {/* Phone Login */}
        <button
          onClick={() => navigate('/phone-login')}
          className="group w-full flex items-center gap-4 
            bg-gradient-to-r from-emerald-500 to-green-600
            text-white p-4 rounded-2xl
            shadow-lg shadow-green-200
            hover:shadow-xl hover:shadow-green-300
            hover:-translate-y-1 active:scale-95
            transition-all duration-300"
        >
          <div className="bg-white/20 p-3 rounded-xl 
            group-hover:rotate-12 transition-transform duration-300">
            <Phone size={24} />
          </div>

          <div className="text-left flex-1">
            <h3 className="font-semibold text-base sm:text-lg">
              Login with Number
            </h3>
            <p className="text-green-100 text-xs sm:text-sm">
              Continue using your mobile number
            </p>
          </div>

          <span className="text-xl group-hover:translate-x-1 transition-transform">
            →
          </span>
        </button>

        {/* Back Button */}
        <button
          onClick={() => navigate('/')}
          className="flex items-center justify-center gap-2 
            mx-auto mt-7 text-gray-500 font-medium
            hover:text-indigo-600 transition-all duration-300
            hover:-translate-x-1"
        >
          <ArrowLeft size={18} />
          Back to Home
        </button>

        {/* Footer */}
        <p className="text-center text-gray-400 text-xs mt-8">
          Secure & Easy Login Experience
        </p>

      </div>

      {/* Animation */}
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

export default AuthMethod
