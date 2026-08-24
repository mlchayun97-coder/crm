const LINKS = [
  { href: '#dashboard', label: 'לוח בקרה' },
  { href: '#clients', label: 'לקוחות' },
  { href: '#projects', label: 'פרויקטים' },
  { href: '#tasks', label: 'משימות' },
  { href: '#new-client', label: 'לקוח חדש' },
]

export default function Sidebar() {
  return (
    <nav className="flex w-48 shrink-0 flex-col gap-1 bg-white p-4 shadow-sm">
      {LINKS.map((link) => (
        <a
          key={link.href}
          href={link.href}
          className="rounded-lg px-3 py-2 text-sm font-semibold text-navy-800 transition hover:bg-navy-100"
        >
          {link.label}
        </a>
      ))}
    </nav>
  )
}
