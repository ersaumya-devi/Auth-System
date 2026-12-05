
import { useState, useCallback } from 'react'
import { ToastContext } from '../context/ToastContext'

const ToastIcon = ({ type }) => {
  const iconClasses =
    type === 'error'
      ? 'text-error'
      : type === 'success'
        ? 'text-success'
        : 'text-primary'

  const iconPath =
    type === 'error' ? (
      <path d="M10 10l4 4m-4-4l4 4M9.9 9.9L8.8 8.8M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    ) : type === 'success' ? (
      <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    ) : (
      <path d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    )

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`h-5 w-5 shrink-0 ${iconClasses}`}
    >
      {iconPath}
    </svg>
  )
}

const CloseIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="h-4 w-4 text-text-muted"
  >
    <path d="M18 6L6 18M6 6l12 12" />
  </svg>
)

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([])

  const dismissToast = useCallback((id) => {
    setToasts((prev) =>
      prev.map((t) => (t.id === id ? { ...t, leaving: true } : t))
    )
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id))
    }, 250)
  }, [])

  const show = useCallback(
    (type, message, duration = 4000) => {
      const id = Date.now() + Math.random()
      setToasts((prev) => [...prev, { id, type, message }])
      setTimeout(() => dismissToast(id), duration)
    },
    [dismissToast]
  )

  const value = {
    showToast: show,
    success: (message) => show('success', message),
    error: (message) => show('error', message),
    info: (message) => show('info', message)
  }

  return (
    <ToastContext.Provider value={value}>
      {children}

      <div className="fixed top-5 right-5 z-[999] flex flex-col gap-3 w-[calc(100%-2rem)] max-w-sm">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`toast-item flex w-full items-start gap-3 rounded-2xl border border-secondary border-l-4 bg-surface p-4 shadow-xl ${
              toast.type === 'error'
                ? 'border-l-error'
                : toast.type === 'success'
                  ? 'border-l-success'
                  : 'border-l-primary'
            } ${toast.leaving ? 'toast-leave' : ''}`}
          >
            <span
              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
                toast.type === 'error'
                  ? 'bg-error/10'
                  : toast.type === 'success'
                    ? 'bg-success/10'
                    : 'bg-primary/10'
              }`}
            >
              <ToastIcon type={toast.type} />
            </span>

            <p className="flex-1 text-sm text-text-secondary">{toast.message}</p>

            <button
              onClick={() => dismissToast(toast.id)}
              className="shrink-0 mt-0.5 rounded-full p-1 transition-colors hover:bg-secondary/60"
              aria-label="Close notification"
            >
              <CloseIcon />
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  )
}

export default ToastProvider
