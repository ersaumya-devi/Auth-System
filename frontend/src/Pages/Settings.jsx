
import { Navigate } from 'react-router-dom'
import Navbar from '../Components/Navbar'
import { isAuthenticated } from '../services/authService'
import { Settings as SettingsIcon, ShieldCheck } from 'lucide-react'

const Settings = () => {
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
            Account Settings
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Manage your account preferences.
          </p>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-purple-50 text-purple-600">
            <SettingsIcon size={25} />
          </div>

          <h2 className="text-lg font-semibold text-gray-800">
            Preferences
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            Your account preferences will appear here once the settings API is
            connected.
          </p>

          <div className="mt-6 flex items-center gap-3 rounded-lg bg-green-50 p-3 text-sm text-green-700">
            <ShieldCheck size={18} />
            Account security controls managed from the dashboard
          </div>
        </div>
      </main>
    </div>
  )
}

export default Settings
