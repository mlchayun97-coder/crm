import type { Client, Project } from '../types'

function formatCurrency(value: number) {
  if (value >= 1_000_000) return `₪${(value / 1_000_000).toFixed(1)}M`
  if (value >= 1_000) return `₪${(value / 1_000).toFixed(0)}K`
  return `₪${value}`
}

export default function StatsCards({
  clients,
  projects,
}: {
  clients: Client[]
  projects: Project[]
}) {
  const newLeads = clients.filter((c) =>
    ['הצעת מחיר', 'ממתין לאישור'].includes(c.status),
  ).length
  const activeClients = clients.filter((c) => c.status !== 'הושלם').length
  const projectsInProgress = projects.filter((p) => p.status === 'בביצוע').length
  const expectedRevenue = clients.reduce((sum, c) => sum + (c.estimated_value ?? 0), 0)

  const cards = [
    { label: 'לידים חדשים', value: newLeads },
    { label: 'לקוחות פעילים', value: activeClients },
    { label: 'פרויקטים בביצוע', value: projectsInProgress },
    { label: 'מחזור צפוי', value: formatCurrency(expectedRevenue) },
  ]

  return (
    <section className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {cards.map((card) => (
        <div key={card.label} className="rounded-xl bg-white p-4 shadow-sm">
          <span className="block text-xs font-semibold text-gray-500">{card.label}</span>
          <strong className="mt-1 block text-2xl font-extrabold text-navy-900">
            {card.value}
          </strong>
        </div>
      ))}
    </section>
  )
}
