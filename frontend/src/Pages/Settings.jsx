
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
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="min-w-0 flex-1 p-5 sm:p-8">
        <div className="mb-8 sm:mb-10">
          <h1 className="font-display text-2xl font-bold tracking-tight text-text sm:text-3xl">
            Account Settings
          </h1>

          <p className="mt-2 text-sm text-text-secondary">
            Manage your account preferences.
          </p>
        </div>

        <div className="card rounded-2xl border-secondary bg-surface p-6 shadow-sm sm:p-8">
          <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-secondary text-primary">
            <SettingsIcon size={25} />
          </div>

          <h2 className="text-lg font-semibold text-text">
            Preferences
          </h2>

          <p className="mt-2 text-sm text-text-secondary">
            Your account preferences will appear here once the settings API is
            connected.
          </p>

          <div className="mt-6 flex items-center gap-3 rounded-xl bg-success/10 p-3 text-sm text-success">
            <ShieldCheck size={18} />
            Account security controls managed from the dashboard
          </div>
        </div>
      </main>
    </div>
  )
}

export default Settings
