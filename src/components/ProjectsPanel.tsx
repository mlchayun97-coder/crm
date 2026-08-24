import type { Project } from '../types'

export default function ProjectsPanel({ projects }: { projects: Project[] }) {
  return (
    <section id="projects" className="rounded-xl bg-white p-5 shadow-sm">
      <h2 className="mb-4 text-lg font-bold text-navy-900">התקדמות פרויקטים</h2>
      <ul className="flex flex-col gap-4">
        {projects.map((project) => (
          <li key={project.id}>
            <div className="mb-1 flex items-center justify-between text-sm">
              <span className="font-semibold text-navy-800">
                {project.name}
                {project.location ? `, ${project.location}` : ''}
              </span>
              <span className="text-gray-500">{project.progress_pct}%</span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-navy-100">
              <div
                className="h-full rounded-full bg-gold-500"
                style={{ width: `${project.progress_pct}%` }}
              />
            </div>
          </li>
        ))}
        {projects.length === 0 && <p className="text-center text-sm text-gray-400">אין פרויקטים עדיין</p>}
      </ul>
    </section>
  )
}
