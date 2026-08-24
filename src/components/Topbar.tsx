import { useAuth } from '../contexts/AuthContext'

export default function Topbar() {
  const { session, signOut } = useAuth()
  const initials = (session?.user.email ?? '?').slice(0, 2).toUpperCase()

  return (
    <header className="flex items-center justify-between bg-gradient-to-l from-navy-800 to-navy-700 px-6 py-4 text-white shadow-md">
      <div className="flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 text-xl text-gold-500">
          ◭
        </span>
        <div>
          <h1 className="text-lg font-bold">אבני דרך בנייה</h1>
          <p className="text-xs text-white/70">מערכת ניהול לקוחות ופרויקטים</p>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gold-500 text-sm font-bold text-navy-900">
          {initials}
        </span>
        <span className="text-sm">{session?.user.email}</span>
        <button
          onClick={signOut}
          className="rounded-lg bg-white/10 px-3 py-1.5 text-xs font-semibold transition hover:bg-white/20"
        >
          התנתקות
        </button>
      </div>
    </header>
  )
}
