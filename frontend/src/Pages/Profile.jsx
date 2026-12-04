
import { Navigate } from 'react-router-dom'
import Navbar from '../Components/Navbar'
import { isAuthenticated } from '../services/authService'
import { UserRound, Mail, Phone } from 'lucide-react'

const Profile = () => {
  const authenticated = isAuthenticated()

  // Authentication protection
  if (!authenticated) {
    return <Navigate to="/login" replace />
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <main className="min-w-0 flex-1 p-5 sm:p-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-800 sm:text-3xl">
            My Profile
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            View and manage your personal information.
          </p>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
            <UserRound size={25} />
          </div>

          <h2 className="text-lg font-semibold text-gray-800">
            Profile Information
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            Your personal details will appear here once the profile API is
            connected.
          </p>

          <div className="mt-6 space-y-3">
            <div className="flex items-center gap-3 rounded-lg bg-gray-50 p-3 text-sm text-gray-700">
              <Mail size={18} className="text-gray-400" />
              Email managed by your authentication provider
            </div>

            <div className="flex items-center gap-3 rounded-lg bg-gray-50 p-3 text-sm text-gray-700">
              <Phone size={18} className="text-gray-400" />
              Mobile number used for verification
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

export default Profile
