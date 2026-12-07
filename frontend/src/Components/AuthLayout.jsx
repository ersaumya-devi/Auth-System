
import { ShieldCheck, Mail } from "lucide-react";

const AuthLayout = ({ children }) => {
  return (
    <div className="relative flex min-h-screen overflow-x-hidden bg-background">

      {/* Animated Background Video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        poster="/Images/Register-bg.jpg"
        className="fixed inset-0 z-0 h-full w-full object-cover"
        aria-hidden="true"
      >
        <source src="/Videos/background1.mp4" type="video/mp4" />
      </video>

      {/* Dark Navy Overlay */}
      <div className="pointer-events-none fixed inset-0 z-[1] bg-background/40" />

      {/* Decorative Background Glows */}
      <div className="pointer-events-none fixed -left-32 top-20 z-[2] h-80 w-80 rounded-full bg-primary/10 blur-[120px]" />

      <div className="pointer-events-none fixed -bottom-32 right-0 z-[2] h-96 w-96 rounded-full bg-primary-deep/10 blur-[130px]" />

      {/* Left Branding Section */}
      <section className="relative z-10 hidden min-h-screen w-1/2 flex-col justify-center px-10 py-8 lg:flex lg:px-12 xl:px-16">
        <div className="relative z-10 mx-auto w-full max-w-xl">

          {/* Brand Identity */}
          <div className="mb-10 flex items-center gap-3">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary text-xl font-extrabold text-white shadow-lg shadow-primary/30">
              B
            </div>

            <div>
              <h2 className="text-lg font-bold tracking-[0.18em] text-white">
                BITMAX
              </h2>

              <p className="text-[10px] font-medium uppercase tracking-[0.25em] text-white/55">
                Secure Technology
              </p>
            </div>
          </div>

          {/* Hero Content */}
          <div className="max-w-lg">
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.3em] text-primary">
              YOUR DIGITAL SECURITY PARTNER
            </p>

            <h1 className="text-4xl font-bold leading-[1.15] tracking-tight text-white lg:text-5xl xl:text-[58px]">
              Your Security.
              <br />

              <span className="bg-gradient-to-r from-primary via-primary-deep to-white bg-clip-text text-transparent">
                Your Control.
              </span>
            </h1>

            <p className="mt-6 max-w-md text-base leading-8 text-text-secondary lg:text-lg">
              A smarter, simpler and more secure way to access your digital
              world. Everything you need, protected in one place.
            </p>
          </div>

          {/* Feature Cards */}
          <div className="mt-10 grid grid-cols-2 gap-4">

            {/* Secure Access */}
            <div className="group rounded-2xl border border-white/10 bg-surface/70 p-5 backdrop-blur-xl transition-all duration-300 hover:border-primary/50 hover:bg-surface-soft/80">

              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-primary/15 text-primary transition-all duration-300 group-hover:bg-primary/25 group-hover:text-white">
                <ShieldCheck
                  size={24}
                  strokeWidth={1.8}
                  aria-hidden="true"
                />
              </div>

              <h3 className="text-sm font-semibold text-white">
                Secure Access
              </h3>

              <p className="mt-1 text-xs text-text-secondary">
                Your account stays protected.
              </p>
            </div>

            {/* Smart Verification */}
            <div className="group rounded-2xl border border-white/10 bg-surface/70 p-5 backdrop-blur-xl transition-all duration-300 hover:border-primary/50 hover:bg-surface-soft/80">

              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-primary/15 text-primary transition-all duration-300 group-hover:bg-primary/25 group-hover:text-white">
                <Mail
                  size={24}
                  strokeWidth={1.8}
                  aria-hidden="true"
                />
              </div>

              <h3 className="text-sm font-semibold text-white">
                Smart Verification
              </h3>

              <p className="mt-1 text-xs text-text-secondary">
                Reliable OTP authentication.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Right Registration Form */}
      <section className="relative z-10 flex min-h-screen w-full items-center justify-center px-4 py-8 sm:px-8 lg:w-1/2 lg:px-10 xl:px-14">
        <div className="w-full max-w-lg">

          <div className="w-full rounded-3xl border border-secondary bg-surface/95 p-6 shadow-2xl shadow-black/40 backdrop-blur-2xl sm:p-9 lg:p-10 xl:p-11">
              {children}
          </div>

        </div>
      </section>

    </div>
  );
};

export { AuthLayout };
export default AuthLayout;
