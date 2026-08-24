import type { Task } from '../types'

function formatDue(due: string | null) {
  if (!due) return ''
  const date = new Date(due)
  const today = new Date()
  const isToday = date.toDateString() === today.toDateString()
  if (isToday) return date.toLocaleTimeString('he-IL', { hour: '2-digit', minute: '2-digit' })
  return date.toLocaleDateString('he-IL', { day: '2-digit', month: '2-digit' })
}

export default function TasksPanel({
  tasks,
  onToggle,
}: {
  tasks: Task[]
  onToggle: (id: string, done: boolean) => void
}) {
  return (
    <section id="tasks" className="rounded-xl bg-white p-5 shadow-sm">
      <h2 className="mb-4 text-lg font-bold text-navy-900">משימות להיום</h2>
      <ul className="flex flex-col gap-3">
        {tasks.map((task) => (
          <li key={task.id} className="flex items-center gap-3 text-sm">
            <input
              type="checkbox"
              checked={task.done}
              onChange={(e) => onToggle(task.id, e.target.checked)}
              className="h-4 w-4 accent-gold-500"
            />
            <span className={task.done ? 'flex-1 text-gray-400 line-through' : 'flex-1 text-navy-800'}>
              {task.title}
            </span>
            <small className="text-gray-400">{formatDue(task.due_at)}</small>
          </li>
        ))}
        {tasks.length === 0 && <p className="text-center text-sm text-gray-400">אין משימות</p>}
      </ul>
    </section>
  )
}
