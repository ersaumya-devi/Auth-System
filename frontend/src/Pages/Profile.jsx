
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
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="min-w-0 flex-1 p-5 sm:p-8">
        <div className="mb-8 sm:mb-10">
          <h1 className="font-display text-2xl font-bold tracking-tight text-text sm:text-3xl">
            My Profile
          </h1>

          <p className="mt-2 text-sm text-text-secondary">
            View and manage your personal information.
          </p>
        </div>

        <div className="card rounded-2xl border-secondary bg-surface p-6 shadow-sm sm:p-8">
          <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <UserRound size={25} />
          </div>

          <h2 className="text-lg font-semibold text-text">
            Profile Information
          </h2>

          <p className="mt-2 text-sm text-text-secondary">
            Your personal details will appear here once the profile API is
            connected.
          </p>

          <div className="mt-6 space-y-3">
            <div className="flex items-center gap-3 rounded-xl bg-secondary/60 p-3 text-sm text-text-secondary">
              <Mail size={18} className="text-text-muted" />
              Email managed by your authentication provider
            </div>

            <div className="flex items-center gap-3 rounded-xl bg-secondary/60 p-3 text-sm text-text-secondary">
              <Phone size={18} className="text-text-muted" />
              Mobile number used for verification
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

export default Profile
