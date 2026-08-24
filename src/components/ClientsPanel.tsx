import { useMemo, useState } from 'react'
import type { ClientWithProjects } from '../hooks/useClients'
import StatusTag from './StatusTag'

function formatValue(value: number | null) {
  if (value == null) return '—'
  return `₪${value.toLocaleString('he-IL')}`
}

export default function ClientsPanel({ clients }: { clients: ClientWithProjects[] }) {
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return clients
    return clients.filter((c) => {
      const projectNames = c.projects.map((p) => p.name).join(' ')
      return [c.company_name, c.contact_name, c.phone, projectNames]
        .filter(Boolean)
        .some((field) => field!.toLowerCase().includes(q))
    })
  }, [clients, query])

  return (
    <section id="clients" className="rounded-xl bg-white p-5 shadow-sm">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-lg font-bold text-navy-900">לקוחות</h2>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="חיפוש לקוח, פרויקט או טלפון..."
          className="w-64 rounded-lg border border-gray-300 px-3 py-1.5 text-sm outline-none focus:border-navy-700 focus:ring-2 focus:ring-navy-700/20"
        />
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[720px] text-sm">
          <thead>
            <tr className="border-b border-gray-200 text-right text-xs font-semibold text-gray-500">
              <th className="py-2">לקוח</th>
              <th className="py-2">איש קשר</th>
              <th className="py-2">טלפון</th>
              <th className="py-2">פרויקט</th>
              <th className="py-2">שווי</th>
              <th className="py-2">סטטוס</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((client) => (
              <tr key={client.id} className="border-b border-gray-100 last:border-0">
                <td className="py-3 font-semibold text-navy-900">{client.company_name}</td>
                <td className="py-3 text-gray-600">{client.contact_name ?? '—'}</td>
                <td className="py-3 text-gray-600">{client.phone ?? '—'}</td>
                <td className="py-3 text-gray-600">
                  {client.projects.length > 0
                    ? client.projects.map((p) => p.name).join(', ')
                    : '—'}
                </td>
                <td className="py-3 text-gray-600">{formatValue(client.estimated_value)}</td>
                <td className="py-3">
                  <StatusTag status={client.status} />
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={6} className="py-6 text-center text-gray-400">
                  לא נמצאו לקוחות
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  )
}
